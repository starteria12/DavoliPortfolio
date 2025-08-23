import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { usePortfolioState } from '@/hooks/use-portfolio-state';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const { t } = usePortfolioState();
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t.required;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.message.trim()) {
      newErrors.message = t.required;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API endpoint
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });

      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast({
        title: "Message sent!",
        description: t.messageSent,
      });

      // Reset form
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-lg" noValidate>
      <div>
        <Label htmlFor="name" className="block mb-sm font-medium text-neutral-wheat dark:text-white">
          {t.nameLabel} *
        </Label>
        <Input
          id="name"
          type="text"
          value={formData.name}
          onChange={handleInputChange('name')}
          className="glass text-neutral-wheat dark:text-white placeholder:text-neutral-wheat/60 dark:placeholder:text-white/60"
          required
          aria-describedby={errors.name ? "name-error" : undefined}
          data-testid="input-contact-name"
        />
        {errors.name && (
          <p id="name-error" className="text-accent-red text-sm mt-xs" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email" className="block mb-sm font-medium text-neutral-wheat dark:text-white">
          {t.emailLabel} *
        </Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange('email')}
          className="glass text-neutral-wheat dark:text-white placeholder:text-neutral-wheat/60 dark:placeholder:text-white/60"
          required
          aria-describedby={errors.email ? "email-error" : undefined}
          data-testid="input-contact-email"
        />
        {errors.email && (
          <p id="email-error" className="text-accent-red text-sm mt-xs" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="message" className="block mb-sm font-medium text-neutral-wheat dark:text-white">
          {t.messageLabel} *
        </Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={handleInputChange('message')}
          className="glass text-neutral-wheat dark:text-white placeholder:text-neutral-wheat/60 dark:placeholder:text-white/60 min-h-[120px] resize-y"
          required
          aria-describedby={errors.message ? "message-error" : undefined}
          data-testid="textarea-contact-message"
        />
        {errors.message && (
          <p id="message-error" className="text-accent-red text-sm mt-xs" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent-red hover:bg-accent-red/90 text-white font-semibold py-md px-lg transition-all duration-150 hover:translate-y-[-2px] disabled:hover:translate-y-0"
        data-testid="button-contact-submit"
      >
        {isSubmitting ? t.sendingMessage : t.submitText}
      </Button>

      <div className="text-center mt-xl opacity-80 text-neutral-wheat dark:text-white">
        <p>
          {t.contactInfo}{" "}
          <a href="mailto:mattia@example.com" className="text-accent-red hover:underline">
            mattia@example.com
          </a>
        </p>
      </div>
    </form>
  );
}
