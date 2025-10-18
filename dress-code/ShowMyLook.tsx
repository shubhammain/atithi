"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera, Loader2, Wand2 } from "lucide-react";
import {
  getAIOutfitComments,
  ShowMyLookAICommentsInput,
} from "@/ai/flows/show-my-look-ai-comments";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ShowMyLook() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [comments, setComments] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setComments([]);
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
      
      // It's good practice to revoke the object URL when the component unmounts
      // but in this simple case, it's not critical.
    }
  };

  const handleGetComments = async () => {
    if (!file) {
      toast({ variant: "destructive", title: t('showMyLook.toast.noPhoto') });
      return;
    }

    setIsLoading(true);
    setComments([]);

    try {
      const dataUri = await fileToDataUri(file);
      const input: ShowMyLookAICommentsInput = { outfitPhotoDataUri: dataUri };
      const result = await getAIOutfitComments(input);
      setComments(result.comments);
    } catch (error) {
      console.error("Outfit comment error:", error);
      toast({
        variant: "destructive",
        title: t('showMyLook.toast.error.title'),
        description: t('showMyLook.toast.error.description'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-secondary/50 border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="text-primary" />
          {t('showMyLook.title')}
        </CardTitle>
        <CardDescription>
          {t('showMyLook.description')}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Input
            id="outfit-photo"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="flex-1"
          />
          <Button
            onClick={handleGetComments}
            disabled={isLoading || !file}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Camera className="mr-2 h-4 w-4" />
            )}
            {t('showMyLook.button')}
          </Button>
        </div>

        {preview && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start pt-4">
            <div className="relative aspect-[3/4] w-full max-w-sm mx-auto">
              <Image
                src={preview}
                alt={t('showMyLook.previewAlt')}
                fill
                className="rounded-lg object-cover"
              />
            </div>

            <div className="pt-2">
              {isLoading && (
                <div className="space-y-2">
                  <p className="font-semibold text-muted-foreground">
                    {t('showMyLook.loading')}
                  </p>
                  <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                </div>
              )}
              {comments.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">{t('showMyLook.commentsTitle')}</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    {comments.map((comment, index) => (
                      <li key={index}>{comment}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
