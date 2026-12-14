import { useState } from 'react';
import { Image as ImageIcon, Loader2, Scissors, Eraser } from 'lucide-react';
import { ImageDropzone } from '../components/media/ImageDropzone';
import { ImagePreviewGrid } from '../components/media/ImagePreviewGrid';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCropBatch, useRemoveBg } from '../hooks/useImage';

const BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:4000';

export function MediaPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [crops, setCrops] = useState(null);
  const [noBg, setNoBg] = useState(null);

  const cropBatch = useCropBatch();
  const removeBg = useRemoveBg();

  function handleDrop(files) {
    const f = files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setCrops(null);
    setNoBg(null);
  }

  async function handleCropAll() {
    if (!file) return;
    const res = await cropBatch.mutateAsync({
      file,
      platforms: ['twitter', 'linkedin', 'instagram', 'threads'],
    });
    setCrops(res.results);
  }

  async function handleRemoveBg() {
    if (!file) return;
    const res = await removeBg.mutateAsync(file);
    setNoBg(res.url);
  }

  return (
    <div className="space-y-8">
      <header>
        <div className="eyebrow mb-3">Media</div>
        <h1 className="display">Image studio</h1>
        <p className="text-ink-muted mt-3">
          Drop an image. We'll crop it for every platform and strip the background — all on-device.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader eyebrow="Upload" title="Source image" />
          <ImageDropzone onDrop={handleDrop} />

          {preview && (
            <div className="mt-5">
              <img src={preview} alt="preview" className="w-full rounded-sm border border-rule" />
              <div className="flex gap-2 mt-4">
                <Button onClick={handleCropAll} disabled={cropBatch.isPending}>
                  {cropBatch.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scissors className="w-4 h-4" />}
                  Crop for all platforms
                </Button>
                <Button variant="outline" onClick={handleRemoveBg} disabled={removeBg.isPending}>
                  {removeBg.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Eraser className="w-4 h-4" />}
                  Remove background
                </Button>
              </div>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader eyebrow="Results" title="Processed" />
          {!crops && !noBg && (
            <div className="py-16 text-center">
              <ImageIcon className="w-8 h-8 mx-auto text-ink-muted mb-3" strokeWidth={1.5} />
              <p className="text-sm text-ink-muted">Upload an image to begin.</p>
            </div>
          )}
          {crops && (
            <div className="mb-6">
              <div className="eyebrow mb-3">Platform crops</div>
              <ImagePreviewGrid results={crops.map(c => ({ ...c, url: BASE + c.url }))} />
            </div>
          )}
          {noBg && (
            <div>
              <div className="eyebrow mb-3">Background removed</div>
              <div className="border border-rule rounded-sm p-4"
                   style={{ backgroundImage: 'linear-gradient(45deg, #eee 25%, transparent 25%), linear-gradient(-45deg, #eee 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #eee 75%), linear-gradient(-45deg, transparent 75%, #eee 75%)', backgroundSize: '16px 16px', backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0' }}>
                <img src={BASE + noBg} alt="no-bg" className="w-full rounded-sm" />
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}