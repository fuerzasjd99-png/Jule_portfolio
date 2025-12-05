"use client";

import { useState } from 'react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { refineResumeAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Loader2, Wand2, AlertTriangle } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export default function ResumeRefiner() {
  const [rawResume, setRawResume] = useState('');
  const [refinedResume, setRefinedResume] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRefinedResume('');

    const result = await refineResumeAction({rawResume});
    if (result.success && result.refinedResume) {
      setRefinedResume(result.refinedResume);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Paste your raw resume text here..."
          value={rawResume}
          onChange={(e) => setRawResume(e.target.value)}
          className="min-h-[250px] text-base"
          disabled={isLoading}
        />
        <Button type="submit" className="w-full" disabled={isLoading || !rawResume}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Refine My Resume
        </Button>
      </form>

      {error && (
         <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">AI is working its magic...</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-[75%]" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-[80%]" />
          </CardContent>
        </Card>
      )}

      {refinedResume && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-primary">Your Refined Resume</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap font-body text-sm bg-secondary p-4 rounded-md">
              {refinedResume}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
