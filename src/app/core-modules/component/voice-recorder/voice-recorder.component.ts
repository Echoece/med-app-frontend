import { Component, NgZone } from '@angular/core';
import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-voice-recorder',
    imports: [NgIf],
    templateUrl: './voice-recorder.component.html',
    styleUrl: './voice-recorder.component.scss'
})
export class VoiceRecorderComponent {
    recording = false;
    mediaRecorder!: MediaRecorder;
    audioChunks: Blob[] = [];
    transcription: string = '';

    constructor(private http: HttpClient, private ngZone: NgZone) {}


    async startRecording() {
        this.transcription = '';
        this.audioChunks = [];
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaRecorder = new MediaRecorder(stream);

        this.mediaRecorder.ondataavailable = (event) => {
            this.audioChunks.push(event.data);
        };

        this.mediaRecorder.onstop = () => {
            const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
            this.sendAudio(audioBlob);
        };

        this.mediaRecorder.start();
        this.recording = true;
    }

    stopRecording() {
        this.mediaRecorder.stop();
        this.recording = false;
    }

    sendAudio(audioBlob: Blob) {
        const formData = new FormData();
        formData.append('file', audioBlob, 'recording.webm');

        this.http.post<{text: string}>('http://localhost:8003/transcribe', formData)
            .subscribe({
                next: data => this.ngZone.run(()=>{
                    this.transcription = data.text;
                }),
                error: err => this.transcription = 'Error occurred while transcribing'
            });
    }
}
