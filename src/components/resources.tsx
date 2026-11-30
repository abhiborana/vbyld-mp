"use client";

import { FileText } from "lucide-react";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Card, { CardDescription, CardTitle } from "@/components/ui/card";
import { RESOURCES } from "@/lib/constants";
import { useLocale } from "@/providers/localeProvider";

const Resources = () => {
  const { t } = useLocale();

  return (
    <section id="resources" className="mx-auto max-w-[1400px] px-4 py-16">
      <Badge>{t.resources.badge}</Badge>
      <h2 className="mt-3 text-3xl font-bold text-[#081854]">
        {t.resources.title}
      </h2>
      <p className="mt-2 max-w-2xl text-base text-[#4a4a4a]">
        {t.resources.body}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RESOURCES.map((resource) => {
          const copy = t.resources.items[resource.id];
          return (
            <Card key={resource.id} className="flex flex-col">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-[#fde3dc] text-[#bc4717]">
                <FileText className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold tracking-[0.05em] text-[#005696] uppercase">
                {resource.type}
              </p>
              <CardTitle className="mt-1 text-lg">{copy.title}</CardTitle>
              <CardDescription className="mt-2 flex-1">
                {copy.description}
              </CardDescription>
              <Button variant="outline" className="mt-4 w-full" asChild>
                <a
                  href={resource.href}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.resources.download}
                </a>
              </Button>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default Resources;
