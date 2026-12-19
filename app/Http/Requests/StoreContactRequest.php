<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'subject' => ['required', 'string', 'min:3', 'max:180'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            // Honeypot field must remain empty for legitimate visitors.
            'website' => ['nullable', 'max:0'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        $isEn = app()->getLocale() === 'en';

        return [
            'name.required' => $isEn ? 'Name is required.' : 'Nama wajib diisi.',
            'name.min' => $isEn ? 'Name must be at least 2 characters.' : 'Nama minimal 2 karakter.',
            'email.required' => $isEn ? 'Email is required.' : 'Email wajib diisi.',
            'email.email' => $isEn ? 'Please enter a valid email address.' : 'Format email belum valid.',
            'subject.required' => $isEn ? 'Subject is required.' : 'Subjek wajib diisi.',
            'subject.min' => $isEn ? 'Subject must be at least 3 characters.' : 'Subjek minimal 3 karakter.',
            'message.required' => $isEn ? 'Message is required.' : 'Pesan wajib diisi.',
            'message.min' => $isEn ? 'Message must be at least 10 characters.' : 'Pesan minimal 10 karakter.',
            'website.max' => $isEn ? 'Spam verification failed.' : 'Verifikasi anti-spam gagal.',
        ];
    }
}
