import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MediaUploadStep = ({ formData, updateFormData, onNext, onPrevious }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const maxImages = 10;
  const maxFileSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const currentImages = formData?.images || [];
    const validFiles = files?.filter(file => {
      if (!allowedTypes?.includes(file?.type)) {
        alert(`${file?.name} is not a supported image format`);
        return false;
      }
      if (file?.size > maxFileSize) {
        alert(`${file?.name} is too large. Maximum size is 5MB`);
        return false;
      }
      return true;
    });

    if (currentImages?.length + validFiles?.length > maxImages) {
      alert(`You can only upload up to ${maxImages} images`);
      return;
    }

    validFiles?.forEach((file, index) => {
      const fileId = Date.now() + index;
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));

      // Mock file upload with progress
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = {
          id: fileId,
          file: file,
          url: e?.target?.result,
          name: file?.name,
          size: file?.size,
          isPrimary: currentImages?.length === 0 && index === 0
        };

        // Simulate upload progress
        let progress = 0;
        const interval = setInterval(() => {
          progress += Math.random() * 30;
          if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setUploadProgress(prev => {
              const updated = { ...prev };
              delete updated?.[fileId];
              return updated;
            });
          }
          setUploadProgress(prev => ({ ...prev, [fileId]: Math.min(progress, 100) }));
        }, 200);

        updateFormData({
          images: [...currentImages, newImage]
        });
      };
      reader?.readAsDataURL(file);
    });
  };

  const removeImage = (imageId) => {
    const updatedImages = (formData?.images || [])?.filter(img => img?.id !== imageId);
    updateFormData({ images: updatedImages });
  };

  const setPrimaryImage = (imageId) => {
    const updatedImages = (formData?.images || [])?.map(img => ({
      ...img,
      isPrimary: img?.id === imageId
    }));
    updateFormData({ images: updatedImages });
  };

  const handleNext = () => {
    onNext();
  };

  const currentImages = formData?.images || [];

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Media Upload
        </h3>
        <p className="text-muted-foreground">
          Add high-quality images to showcase your business. The first image will be your primary photo.
        </p>
      </div>
      <div className="space-y-6">
        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-smooth ${
            dragActive
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Icon name="Upload" size={24} className="text-muted-foreground" />
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-foreground mb-2">
                Drop images here or click to browse
              </h4>
              <p className="text-sm text-muted-foreground">
                Support for JPEG, PNG, WebP up to 5MB each. Maximum {maxImages} images.
              </p>
            </div>
            
            <Button
              variant="outline"
              onClick={() => fileInputRef?.current?.click()}
              iconName="Plus"
              iconPosition="left"
            >
              Select Images
            </Button>
          </div>
        </div>

        {/* Image Grid */}
        {currentImages?.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-foreground">
                Uploaded Images ({currentImages?.length}/{maxImages})
              </h4>
              <span className="text-sm text-muted-foreground">
                Click on an image to set as primary
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {currentImages?.map((image) => (
                <div key={image?.id} className="relative group">
                  <div className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-smooth ${
                    image?.isPrimary ? 'border-primary' : 'border-border hover:border-primary/50'
                  }`}>
                    <Image
                      src={image?.url}
                      alt={image?.name}
                      className="w-full h-full object-cover cursor-pointer"
                      onClick={() => setPrimaryImage(image?.id)}
                    />
                    
                    {image?.isPrimary && (
                      <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                        Primary
                      </div>
                    )}
                    
                    {uploadProgress?.[image?.id] !== undefined && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-white text-sm">
                          {Math.round(uploadProgress?.[image?.id])}%
                        </div>
                      </div>
                    )}
                    
                    <button
                      onClick={() => removeImage(image?.id)}
                      className="absolute top-2 right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </div>
                  
                  <div className="mt-2 text-xs text-muted-foreground truncate">
                    {image?.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Guidelines */}
        <div className="bg-muted rounded-lg p-4">
          <h4 className="font-medium text-foreground mb-2">Image Guidelines</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={14} className="text-success" />
              <span>Use high-resolution images (minimum 800x600)</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={14} className="text-success" />
              <span>Show your business interior, exterior, and products/services</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={14} className="text-success" />
              <span>Ensure good lighting and clear focus</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="X" size={14} className="text-destructive" />
              <span>Avoid blurry, dark, or heavily filtered images</span>
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onPrevious}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Location
          </Button>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-muted-foreground">
              <Icon name="Save" size={16} className="inline mr-1" />
              Auto-saved just now
            </div>
            
            <Button
              variant="default"
              onClick={handleNext}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Continue to Contact Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaUploadStep;