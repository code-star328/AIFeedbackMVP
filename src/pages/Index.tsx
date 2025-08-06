import React, { useState } from 'react';
import { Sparkles, Camera, Brain, Zap, Heart, Star, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageUpload } from '@/components/ImageUpload';
import { ChatInterface } from '@/components/ChatInterface';
import { FeatureCard } from '@/components/FeatureCard';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/hero-image.jpg';

const Index = () => {
  const [uploadedImage, setUploadedImage] = useState<string | undefined>();
  const [currentStep, setCurrentStep] = useState<'upload' | 'analyze' | 'chat'>('upload');

  const handleImageUpload = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);
    setCurrentStep('chat'); // Go directly to chat after upload
  };

  const handleRemoveImage = () => {
    if (uploadedImage) {
      URL.revokeObjectURL(uploadedImage);
    }
    setUploadedImage(undefined);
    setCurrentStep('upload');
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced computer vision analyzes your outfit's colors, patterns, fit, and overall composition"
    },
    {
      icon: Sparkles,
      title: "Personalized Feedback",
      description: "Get tailored suggestions based on your style preferences, body type, and current trends"
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Receive comprehensive style feedback in seconds, not hours"
    },
    {
      icon: Heart,
      title: "Confidence Building",
      description: "Learn what works for you and build confidence in your personal style choices"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-bg">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-16 text-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="space-y-4 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-card/50 border border-border/50 rounded-full text-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="gradient-text font-medium">AI Style Assistant</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Get <span className="gradient-text">AI-Powered</span><br />
              Style Feedback
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Upload your outfit photo and receive instant, personalized fashion advice from our advanced AI style assistant
            </p>
          </div>

          <div className="animate-scale-in">
            <img
              src={heroImage}
              alt="AI Style Assistant"
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl glow-primary"
            />
          </div>
        </div>
      </section>

      {/* Main App Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Image Upload & Analysis */}
            <div className="space-y-6 animate-slide-up">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Ready to upgrade your style?
                </h2>
                <p className="text-muted-foreground">
                  Upload a photo of your outfit and let our AI provide detailed feedback
                </p>
              </div>

              {currentStep === 'upload' && (
                <ImageUpload
                  onImageUpload={handleImageUpload}
                  uploadedImage={uploadedImage}
                  onRemoveImage={handleRemoveImage}
                  className="animate-fade-in"
                />
              )}

              {currentStep === 'analyze' && (
                <div className="glass rounded-xl p-8 text-center animate-fade-in">
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-primary rounded-full w-fit mx-auto glow-primary animate-glow-pulse">
                      <Brain className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold gradient-text">Analyzing Your Style</h3>
                    <p className="text-muted-foreground">Our AI is examining your outfit for colors, fit, and styling opportunities...</p>
                    <div className="flex justify-center space-x-1 mt-4">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 'chat' && uploadedImage && (
                <div className="space-y-4 animate-fade-in">
                  <ImageUpload
                    onImageUpload={handleImageUpload}
                    uploadedImage={uploadedImage}
                    onRemoveImage={handleRemoveImage}
                  />
                  <div className="text-center">
                    <Button
                      onClick={() => setCurrentStep('upload')}
                      variant="outline"
                      className="border-border/50 hover:border-primary/50"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Different Photo
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Chat Interface */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <ChatInterface />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our <span className="gradient-text">AI Style Assistant</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Advanced AI technology meets fashion expertise to give you the best style advice
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="glass rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-primary opacity-5" />
            
            <div className="relative z-10 space-y-6">
              <div className="space-y-4">
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  Ready to Transform Your Style?
                </h2>
                <p className="text-muted-foreground text-lg">
                  Join thousands of users who've already upgraded their fashion game with our AI assistant
                </p>
              </div>
              
              <Button
                onClick={() => document.querySelector('#upload-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-3 glow-primary"
              >
                <Camera className="w-5 h-5 mr-2" />
                Start Your Style Journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="p-2 bg-gradient-primary rounded-lg glow-primary">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold gradient-text">AI Style Assistant</span>
          </div>
          <p className="text-muted-foreground text-sm">
            Powered by advanced AI • Your personal fashion advisor
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;