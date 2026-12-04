import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUploadStoreImageMutation } from '@/hooks/useStoreSettings';
import { Image as ImageIcon, Loader2, RotateCcw, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const ASPECT_RATIO_CLASSES = {
  '4/5': 'aspect-[4/5] max-w-[220px]',
  '4/3': 'aspect-[4/3] max-w-[280px]',
  '1/1': 'aspect-square max-w-[220px]',
  '16/9': 'aspect-[16/9] max-w-[340px]',
} as const;

export interface StoreImageFieldProps {
  id: string;
  label: string;
  description?: string;
  value?: string;
  defaultPreview?: string;
  aspectRatio?: keyof typeof ASPECT_RATIO_CLASSES;
  recommendedSize?: string;
  uploadPrefix?: string;
  optional?: boolean;
  onChange: (url: string) => void;
}

export function StoreImageField({
  id,
  label,
  description,
  value = '',
  defaultPreview,
  aspectRatio = '4/3',
  recommendedSize,
  uploadPrefix = 'page',
  optional = false,
  onChange,
}: StoreImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const uploadMutation = useUploadStoreImageMutation();

  const trimmedValue = value.trim();
  const previewSrc = trimmedValue || defaultPreview || '';
  const hasCustomImage = trimmedValue.length > 0;

  const handleUploadFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WEBP).');
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast.error('Dung lượng ảnh tối đa 5MB. Vui lòng nén ảnh trước khi tải lên.');
      return;
    }

    try {
      const publicUrl = await uploadMutation.mutateAsync({
        file,
        prefix: uploadPrefix,
      });
      onChange(publicUrl);
      toast.success('Đã tải hình ảnh lên hệ thống! Nhấn Lưu để áp dụng.');
    } catch {
      // Error toast is already handled in useUploadStoreImageMutation
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await handleUploadFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await handleUploadFile(file);
    }
  };

  const handleReset = () => {
    onChange('');
  };

  return (
    <div className="space-y-3 p-4 rounded-xl bg-muted/40 border border-border">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <Label
            htmlFor={id}
            className="text-sm font-semibold text-foreground flex items-center gap-1.5"
          >
            <ImageIcon size={15} className="text-primary shrink-0" />
            <span>{label}</span>
            {optional && (
              <span className="text-[11px] font-normal text-muted-foreground">(Tùy chọn)</span>
            )}
          </Label>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>

        {hasCustomImage && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-7 px-2.5 text-xs text-muted-foreground hover:text-destructive"
          >
            {defaultPreview ? (
              <>
                <RotateCcw size={12} className="mr-1" /> Khôi phục mặc định
              </>
            ) : (
              <>
                <X size={12} className="mr-1" /> Gỡ ảnh
              </>
            )}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Live Preview */}
        <div className="md:col-span-5 flex flex-col gap-2">
          <div
            className={cn(
              'relative w-full rounded-xl overflow-hidden border border-border bg-background shadow-xs',
              ASPECT_RATIO_CLASSES[aspectRatio],
            )}
          >
            {previewSrc ? (
              <img src={previewSrc} alt={label} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground p-4 text-center gap-1.5">
                <ImageIcon size={24} className="opacity-40" />
                <span className="text-[11px]">Chưa cấu hình ảnh</span>
              </div>
            )}

            <span
              className={cn(
                'absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs backdrop-blur-sm',
                hasCustomImage
                  ? 'bg-primary/90 text-primary-foreground'
                  : 'bg-background/85 text-muted-foreground border border-border',
              )}
            >
              {hasCustomImage
                ? 'Ảnh tùy chỉnh'
                : defaultPreview
                  ? 'Ảnh mặc định'
                  : 'Không hiển thị'}
            </span>
          </div>
          {recommendedSize && (
            <span className="text-[11px] text-muted-foreground">
              Khuyên dùng: {recommendedSize}
            </span>
          )}
        </div>

        {/* Upload Dropzone & URL Input */}
        <div className="md:col-span-7 space-y-3">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => !uploadMutation.isPending && inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !uploadMutation.isPending) {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            className={cn(
              'w-full min-h-[104px] rounded-xl border border-dashed flex flex-col items-center justify-center px-4 py-3 text-center cursor-pointer transition-all',
              isDragging
                ? 'border-primary bg-primary/10 text-foreground'
                : 'border-input bg-background hover:border-primary/60 hover:bg-accent/40 text-muted-foreground hover:text-foreground',
              uploadMutation.isPending && 'pointer-events-none opacity-70',
            )}
          >
            {uploadMutation.isPending ? (
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Loader2 className="animate-spin text-primary" size={16} />
                <span>Đang tải ảnh lên Supabase Storage...</span>
              </div>
            ) : (
              <>
                <Upload size={18} className="mb-1.5 text-primary" />
                <span className="text-xs font-semibold text-foreground">
                  Kéo thả hoặc nhấn để tải ảnh từ máy tính
                </span>
                <span className="text-[11px] text-muted-foreground mt-0.5">
                  Hỗ trợ JPG, PNG, WEBP (tối đa 5MB)
                </span>
              </>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              disabled={uploadMutation.isPending}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={id} className="text-xs text-muted-foreground">
              Hoặc dán đường dẫn URL hình ảnh trực tiếp
            </Label>
            <Input
              id={id}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://..."
              className="bg-background text-xs h-9"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
