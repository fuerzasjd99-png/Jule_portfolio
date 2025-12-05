"use client";

import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Download } from 'lucide-react';
import Link from 'next/link';

export default function DownloadableResume() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
            <div className='space-y-1.5'>
                <CardTitle className="font-headline text-primary">Jule Darell P. Fuerzas</CardTitle>
                <CardDescription>Computer Science Student</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="flex justify-center items-center p-12">
           <Button asChild size="lg">
              <Link href="/jule_cv.pdf" target="_blank" download>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
