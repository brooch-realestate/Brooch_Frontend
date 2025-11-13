interface PageHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function PageHeading({ title, subtitle, className = '' }: PageHeadingProps) {
  return (
    <div className={`text-center py-16 md:py-24 lg:py-32 px-4 bg-gradient-to-b from-accent-300 via-accent-100 to-accent-300 ${className}`}>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-500 mb-3 md:mb-6">
        {title}
      </h1>
      {subtitle && (
        <p className="text-base md:text-lg text-gray-900 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
