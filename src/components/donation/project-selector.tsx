"use client";

import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DONATION_PROJECTS } from "@/components/donation/projects";

type ProjectSelectorProps = Record<string, never>;

export function ProjectSelector({}: ProjectSelectorProps) {
  return (
    <FormItem>
      <FormLabel>Select Project</FormLabel>
      <Select>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="Choose a project to support" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          {DONATION_PROJECTS.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              <div className="flex flex-col">
                <span className="font-medium">{project.name}</span>
                <span className="text-sm text-muted-foreground">
                  {project.description}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  );
}
