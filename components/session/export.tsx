// components/session/Export.tsx
import React from "react";
import { Download, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Export: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Export & Reports</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start">
              <Download className="h-4 w-4 mr-2" />
              Export to PDF
            </Button>
            <Button className="w-full justify-start">
              <Download className="h-4 w-4 mr-2" />
              Export to Word
            </Button>
            <Button className="w-full justify-start">
              <Download className="h-4 w-4 mr-2" />
              Export Citations
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Report Generation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Research Summary
            </Button>
            <Button className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Literature Review
            </Button>
            <Button className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Methodology Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Export;