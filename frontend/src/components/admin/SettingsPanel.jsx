import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSettingsStore } from '@/store';
import toast from 'react-hot-toast';
import { Loader2, Save, Phone, Mail, MessageCircle, Building2 } from 'lucide-react';
import { cn } from '@/utils';

const settingsSchema = z.object({
  businessName: z.string().min(1, 'Business name is required'),
  whatsappNumber: z.string().min(1, 'WhatsApp number is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  gmail: z.string().min(1, 'Email is required').email('Enter a valid email'),
});

export default function SettingsPanel() {
  const { settings, loading, fetchSettings, updateSettings } = useSettingsStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      businessName: '',
      whatsappNumber: '',
      phoneNumber: '',
      gmail: '',
    },
  });

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // Sync form when settings load
  useEffect(() => {
    if (settings) {
      reset({
        businessName: settings.businessName || '',
        whatsappNumber: settings.whatsappNumber || '',
        phoneNumber: settings.phoneNumber || '',
        gmail: settings.gmail || '',
      });
    }
  }, [settings, reset]);

  const onSubmit = async (values) => {
    try {
      await updateSettings(values);
      toast.success('Settings saved successfully');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save settings';
      toast.error(msg);
    }
  };

  const fields = [
    {
      id: 'businessName',
      label: 'Business Name',
      icon: Building2,
      placeholder: 'e.g. J.D.Grace Agency',
      type: 'text',
    },
    {
      id: 'whatsappNumber',
      label: 'WhatsApp Number',
      icon: MessageCircle,
      placeholder: 'e.g. 918144696539',
      type: 'tel',
      hint: 'Country code without + (e.g. 918144696539)',
    },
    {
      id: 'phoneNumber',
      label: 'Phone Number',
      icon: Phone,
      placeholder: 'e.g. +91 81446 96539',
      type: 'tel',
    },
    {
      id: 'gmail',
      label: 'Email Address',
      icon: Mail,
      placeholder: 'e.g. sales@company.com',
      type: 'email',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-heading text-lg font-bold text-navy-500">Business Settings</h2>
        <p className="text-sm text-steel-400 font-body">
          Update your contact information and business details
        </p>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="bg-white rounded-xl border border-steel-100 p-6 space-y-5">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.id}>
                <label htmlFor={field.id} className="label-field flex items-center gap-2">
                  <Icon className="w-4 h-4 text-aqua-500" />
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  className={cn('input-field', errors[field.id] && 'border-red-400')}
                  {...register(field.id)}
                />
                {field.hint && !errors[field.id] && (
                  <p className="mt-1 text-xs text-steel-400">{field.hint}</p>
                )}
                {errors[field.id] && (
                  <p className="mt-1 text-xs text-red-500">{errors[field.id].message}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Save */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => reset()}
            disabled={!isDirty || loading}
            className="btn-ghost"
          >
            Discard Changes
          </button>
          <button type="submit" disabled={loading || !isDirty} className="btn-primary">
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Settings
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
