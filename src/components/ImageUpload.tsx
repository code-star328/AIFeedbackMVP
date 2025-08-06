import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
  uploadedImage?: string;
  onRemoveImage?: () => void;
  className?: string;
  chatImageHandler?: (file: File) => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageUpload,
  uploadedImage,
  onRemoveImage,
  className
}) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const { toast } = useToast();

  const checkApiKey = () => {
    const apiKey = localStorage.getItem('openai_api_key');
    if (!apiKey?.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your OpenAI API key in the chat settings to upload images",
        variant: "destructive"
      });
      return false;
    }
    return true;
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      if (checkApiKey()) {
        onImageUpload(acceptedFiles[0]);
      }
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false)
  });

  if (uploadedImage) {
    return (
      <div className={cn("relative group", className)}>
        <img
          src={uploadedImage}
          alt="Uploaded style"
          className="w-full max-w-md mx-auto rounded-xl object-cover shadow-lg"
        />
        {onRemoveImage && (
          <Button
            onClick={onRemoveImage}
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative overflow-hidden cursor-pointer transition-all duration-300",
        "border-2 border-dashed rounded-xl p-8",
        "glass hover:bg-card/80",
        isDragActive
          ? "border-primary bg-primary/5 glow-primary"
          : "border-border hover:border-primary/50",
        className
      )}
    >
      <input {...getInputProps()} />
      
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className={cn(
          "p-4 rounded-full transition-all duration-300",
          "bg-gradient-primary glow-primary",
          isDragActive && "scale-110"
        )}>
          {isDragActive ? (
            <ImageIcon className="w-8 h-8 text-primary-foreground" />
          ) : (
            <Upload className="w-8 h-8 text-primary-foreground" />
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold gradient-text">
            {isDragActive ? "Drop your image here" : "Upload your style photo"}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Drag & drop your outfit photo or click to browse. 
            Get instant AI-powered style feedback!
          </p>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <span>PNG</span>
          <span>•</span>
          <span>JPG</span>
          <span>•</span>
          <span>WEBP</span>
        </div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float" />
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/60 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};