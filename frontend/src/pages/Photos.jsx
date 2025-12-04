import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Image as ImageIcon, ExternalLink, Save } from 'lucide-react';

export default function Photos() {
  const { trip, updateTrip } = useTrip();
  const [link, setLink] = useState(trip.photoLink || '');
  const [isEditing, setIsEditing] = useState(!trip.photoLink);

  const handleSave = () => {
    updateTrip({ photoLink: link });
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pt-10">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Trip Photos</h1>
        <p className="text-muted-foreground">Keep all your memories in one place. Link your Google Drive album here.</p>
      </div>

      <Card className="border-none shadow-xl bg-white overflow-hidden">
        <div className="h-2 bg-gradient-primary w-full" />
        <CardContent className="p-8 flex flex-col items-center text-center gap-6">
          <div className="p-6 bg-blue-50 text-primary rounded-full">
             <ImageIcon size={48} />
          </div>

          {trip.photoLink && !isEditing ? (
            <div className="w-full space-y-6">
              <div className="p-4 bg-secondary/50 rounded-lg border border-border text-sm text-muted-foreground break-all">
                {trip.photoLink}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={trip.photoLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-white h-12 text-lg shadow-lg shadow-blue-500/20">
                    <ExternalLink size={20} /> Open Google Drive Album
                  </Button>
                </a>
                <Button variant="outline" onClick={() => setIsEditing(true)} className="h-12">
                  Change Link
                </Button>
              </div>
            </div>
          ) : (
            <div className="w-full space-y-4">
              <div className="space-y-2 text-left">
                <Label>Google Drive / Photos Link</Label>
                <Input 
                  placeholder="https://photos.google.com/share/..." 
                  value={link} 
                  onChange={(e) => setLink(e.target.value)} 
                />
              </div>
              <Button onClick={handleSave} className="w-full gap-2" disabled={!link}>
                <Save size={18} /> Save Link
              </Button>
              {trip.photoLink && (
                <Button variant="ghost" onClick={() => setIsEditing(false)} className="w-full">Cancel</Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>Pro tip: Create a shared album in Google Photos and paste the link here.</p>
      </div>
    </div>
  );
}
