// components/session/Analysis.tsx
import React from "react";
import {
  Search,
  Tags,
  Lightbulb,
  Quote,
  FileText,
  Link,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Analysis: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Research Analysis</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Content Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button className="w-full justify-start">
                <Search className="h-4 w-4 mr-2" />
                Generate Keywords
              </Button>
              <Button className="w-full justify-start">
                <Tags className="h-4 w-4 mr-2" />
                Topic Modeling
              </Button>
              <Button className="w-full justify-start">
                <Lightbulb className="h-4 w-4 mr-2" />
                Find Insights
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Citation Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button className="w-full justify-start">
                <Quote className="h-4 w-4 mr-2" />
                Generate Citations
              </Button>
              <Button className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Bibliography
              </Button>
              <Button className="w-full justify-start">
                <Link className="h-4 w-4 mr-2" />
                Reference Check
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analysis;