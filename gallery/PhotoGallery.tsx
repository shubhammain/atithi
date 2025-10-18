"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera, Loader2, Search, Upload, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { detectFaces, DetectFacesInput } from "@/ai/flows/face-detector";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { weddingEvents } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

type Photo = {
  src: string;
  people: string[];
  event: string;
};

const eventsToExclude = [
  'Breakfast', 
  'Lunch', 
  'Hi-Tea', 
  'Dinner', 
  'Checkout and Depart'
];

const uniqueEvents = [
  "All Events", 
  ...Array.from(new Set(weddingEvents.map(e => e.name)))
    .filter(name => !eventsToExclude.includes(name))
];


export default function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("All Events");
  const [isUploading, setIsUploading] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestPhoto, setGuestPhoto] = useState<File | null>(null);
  const [guestPhotoPreview, setGuestPhotoPreview] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    let result = photos;

    if (selectedEvent !== "All Events") {
      result = result.filter(p => p.event === selectedEvent);
    }

    if (searchTerm) {
      result = result.filter(p => p.people.some(name => name.toLowerCase().includes(searchTerm.toLowerCase())));
    }

    setFilteredPhotos(result);
  }, [searchTerm, selectedEvent, photos]);


  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const dataUri = await fileToDataUri(file);
      const input: DetectFacesInput = { photoDataUri: dataUri };
      const result = await detectFaces(input);

      const newPhoto: Photo = {
        src: dataUri,
        people: result.people.map(p => p.toLowerCase()),
        event: result.event,
      };
      
      setPhotos(prev => [newPhoto, ...prev]);
      const taggedPeople = result.people.length > 0 ? result.people.join(', ') : t('gallery.tagging.none');
      toast({ 
        title: t('gallery.toast.uploadSuccess.title'), 
        description: `${t('gallery.tagging.tagged')}: ${taggedPeople}. ${t('gallery.tagging.event')}: ${result.event}` 
      });
    } catch (error) {
      console.error("Photo upload error:", error);
      toast({
        variant: "destructive",
        title: t('gallery.toast.uploadFailed.title'),
        description: t('gallery.toast.uploadFailed.description'),
      });
    } finally {
      setIsUploading(false);
    }
  };


  const handleGuestPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setGuestPhoto(file);
      const objectUrl = URL.createObjectURL(file);
      setGuestPhotoPreview(objectUrl);
    }
  };

  const handleRegisterGuest = async () => {
    if (!guestName || !guestPhoto) {
      toast({ variant: 'destructive', title: t('gallery.toast.registerIncomplete') });
      return;
    }
    setIsRegistering(true);
    try {
      const dataUri = await fileToDataUri(guestPhoto);
      console.log("Registering guest:", { name: guestName, photo: dataUri.substring(0, 50) + '...' });
      toast({
        title: t('gallery.toast.registerSuccess.title', {name: guestName}),
        description: t('gallery.toast.registerSuccess.description')
      });
      setGuestName('');
      setGuestPhoto(null);
      setGuestPhotoPreview(null);
    } catch (error) {
      toast({ variant: 'destructive', title: t('gallery.toast.registerFailed.title'), description: t('gallery.toast.registerFailed.description') });
    } finally {
      setIsRegistering(false);
    }
  };


  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <CardTitle>{t('gallery.upload.title')}</CardTitle>
              <CardDescription>
                {t('gallery.upload.description')}
              </CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <UserPlus className="mr-2 h-4 w-4" /> {t('gallery.findMe.button')}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{t('gallery.findMe.dialog.title')}</DialogTitle>
                  <DialogDescription>
                    {t('gallery.findMe.dialog.description')}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4 text-left">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t('gallery.findMe.dialog.nameLabel')}</Label>
                    <Input id="name" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder={t('gallery.findMe.dialog.namePlaceholder')}/>
                  </div>
                  <div className="space-y-2">
                     <Label htmlFor="guest-photo-upload">{t('gallery.findMe.dialog.photoLabel')}</Label>
                      <Input id="guest-photo-upload" type="file" accept="image/*" onChange={handleGuestPhotoChange} />
                  </div>
                   {guestPhotoPreview && (
                      <div className="flex justify-center">
                          <Image src={guestPhotoPreview} alt={t('gallery.findMe.dialog.previewAlt')} width={128} height={128} className="rounded-full object-cover aspect-square border-4 border-accent" />
                      </div>
                  )}
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">{t('common.cancel')}</Button>
                  </DialogClose>
                  <Button onClick={handleRegisterGuest} disabled={isRegistering}>
                    {isRegistering && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                    {t('common.register')}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
             <label htmlFor="photo-upload" className="flex-1">
                <Input id="photo-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={isUploading}/>
                <Button asChild className="w-full cursor-pointer">
                    <div>
                        {isUploading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Upload className="mr-2 h-4 w-4" />
                        )}
                        {isUploading ? t('gallery.upload.button.uploading') : t('gallery.upload.button.choose')}
                    </div>
                </Button>
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder={t('gallery.searchPlaceholder')} 
                    className="pl-10 text-base"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger className="w-full md:w-[280px]">
                    <SelectValue placeholder={t('gallery.filterPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                    {uniqueEvents.map(event => (
                        <SelectItem key={event} value={event}>{event === "All Events" ? t('gallery.allEvents') : event}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        
        {filteredPhotos.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-4">
                {filteredPhotos.map((photo, index) => (
                    <div key={index} className="relative aspect-square w-full group">
                        <Image src={photo.src} alt={`${t('gallery.sharedPhotoAlt')} ${index + 1}`} fill className="rounded-lg object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-xs truncate opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="font-bold truncate">{photo.event}</p>
                          <p className="truncate">{photo.people.join(', ') || t('gallery.tagging.none')}</p>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                <p>{photos.length > 0 ? t('gallery.noPhotosMatch') : t('gallery.noPhotosUploaded')}</p>
            </div>
        )}
      </div>
    </div>
  );
}
