import {
  Breadcrumbs,
  type BreadcrumbTrailItem,
} from "@/components/breadcrumbs";

export function PageHeader({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description: string;
  breadcrumb?: BreadcrumbTrailItem[];
}) {
  return (
    <div className="bg-muted py-12">
      <div className="content-wrapper">
        {breadcrumb && (
          <div className="mb-6">
            <Breadcrumbs items={breadcrumb} />
          </div>
        )}
        <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
          {description}
        </p>
      </div>
    </div>
  );
}
