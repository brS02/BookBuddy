'use client';

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Upload, Image as ImageIcon, X, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import LoadingOverlay from '@/components/LoadingOverlay';
import { toast } from 'sonner';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

const formSchema = z.object({
  pdfFile: z
    .custom<File>((val) => val instanceof File, 'PDF file is required')
    .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 50MB`),
  coverImage: z
    .custom<File>((val) => val instanceof File)
    .optional(),
  title: z.string().min(1, 'Title is required').max(100),
  author: z.string().min(1, 'Author name is required').max(100),
  voice: z.string().min(1, 'Please select a voice'),
});

type FormValues = z.infer<typeof formSchema>;

const VOICES = {
  male: [
    { id: 'dave', name: 'Dave', description: 'Young male, British-Essex, casual & conversational' },
    { id: 'daniel', name: 'Daniel', description: 'Middle-aged male, British, authoritative but warm' },
    { id: 'chris', name: 'Chris', description: 'Male, casual & easy-going' },
  ],
  female: [
    { id: 'rachel', name: 'Rachel', description: 'Young female, American, calm & clear' },
    { id: 'sarah', name: 'Sarah', description: 'Young female, American, soft & approachable' },
  ],
};

const UploadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      author: '',
      voice: 'rachel',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(values);
    setIsSubmitting(false);
    toast.success('Book uploaded successfully!');
  };

  const pdfFile = form.watch('pdfFile');
  const coverImage = form.watch('coverImage');

  return (
    <div className="new-book-wrapper">
      {isSubmitting && <LoadingOverlay />}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* PDF Upload */}
          <FormField
            control={form.control}
            name="pdfFile"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Book PDF File</FormLabel>
                <FormControl>
                  <div className="relative">
                    {!pdfFile ? (
                      <div
                        onClick={() => pdfInputRef.current?.click()}
                        className="upload-dropzone border-2 border-dashed border-[var(--border-subtle)]"
                      >
                        <Upload className="upload-dropzone-icon" />
                        <p className="upload-dropzone-text">Click to upload PDF</p>
                        <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                      </div>
                    ) : (
                      <div className="upload-dropzone upload-dropzone-uploaded border-2 border-solid border-[var(--color-brand)]">
                        <div className="flex items-center gap-3 px-4">
                          <Check className="w-6 h-6 text-[var(--color-brand)]" />
                          <p className="upload-dropzone-text truncate max-w-[250px]">{pdfFile.name}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              form.setValue('pdfFile', undefined as any);
                            }}
                            className="upload-dropzone-remove ml-2"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    )}
                    <input
                      type="file"
                      ref={pdfInputRef}
                      className="hidden"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Cover Image Upload */}
          <FormField
            control={form.control}
            name="coverImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Cover Image (Optional)</FormLabel>
                <FormControl>
                  <div className="relative">
                    {!coverImage ? (
                      <div
                        onClick={() => imageInputRef.current?.click()}
                        className="upload-dropzone border-2 border-dashed border-[var(--border-subtle)]"
                      >
                        <ImageIcon className="upload-dropzone-icon" />
                        <p className="upload-dropzone-text">Click to upload cover image</p>
                        <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                      </div>
                    ) : (
                      <div className="upload-dropzone upload-dropzone-uploaded border-2 border-solid border-[var(--color-brand)]">
                        <div className="flex items-center gap-3 px-4">
                          <Check className="w-6 h-6 text-[var(--color-brand)]" />
                          <p className="upload-dropzone-text truncate max-w-[250px]">{coverImage.name}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              form.setValue('coverImage', undefined);
                            }}
                            className="upload-dropzone-remove ml-2"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    )}
                    <input
                      type="file"
                      ref={imageInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex: Rich Dad Poor Dad"
                    className="form-input shadow-soft-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Author */}
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Author Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex: Robert Kiyosaki"
                    className="form-input shadow-soft-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Voice Selector */}
          <FormField
            control={form.control}
            name="voice"
            render={({ field }) => (
              <FormItem className="space-y-4">
                <FormLabel className="form-label">Choose Assistant Voice</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="space-y-6"
                  >
                    {/* Male Voices */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-[var(--text-secondary)]">Male Voices</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {VOICES.male.map((voice) => (
                          <div key={voice.id} className="relative">
                            <RadioGroupItem
                              value={voice.id}
                              id={voice.id}
                              className="peer sr-only"
                            />
                            <Label
                              htmlFor={voice.id}
                              className={cn(
                                "voice-selector-option flex flex-col items-start text-left h-full",
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              )}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div className={cn(
                                  "w-4 h-4 rounded-full border flex items-center justify-center",
                                  field.value === voice.id ? "border-[var(--color-brand)] bg-[var(--color-brand)]" : "border-gray-300"
                                )}>
                                  {field.value === voice.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </div>
                                <span className="font-bold text-[var(--text-primary)]">{voice.name}</span>
                              </div>
                              <span className="text-xs text-[var(--text-secondary)] leading-relaxed">{voice.description}</span>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Female Voices */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-[var(--text-secondary)]">Female Voices</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {VOICES.female.map((voice) => (
                          <div key={voice.id} className="relative">
                            <RadioGroupItem
                              value={voice.id}
                              id={voice.id}
                              className="peer sr-only"
                            />
                            <Label
                              htmlFor={voice.id}
                              className={cn(
                                "voice-selector-option flex flex-col items-start text-left h-full",
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              )}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div className={cn(
                                  "w-4 h-4 rounded-full border flex items-center justify-center",
                                  field.value === voice.id ? "border-[var(--color-brand)] bg-[var(--color-brand)]" : "border-gray-300"
                                )}>
                                  {field.value === voice.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </div>
                                <span className="font-bold text-[var(--text-primary)]">{voice.name}</span>
                              </div>
                              <span className="text-xs text-[var(--text-secondary)] leading-relaxed">{voice.description}</span>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="form-btn" disabled={isSubmitting}>
            Begin Synthesis
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default UploadForm;
