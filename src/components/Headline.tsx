/** A title built like the wordmark: a bold subject with a full stop, then the rest in moss. */
export default function Headline({
  as: Tag = "h2",
  subject,
  children,
  className = "t-display",
}: {
  as?: "h1" | "h2" | "h3" | "p";
  subject: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag className={className}>
      <b>{subject}.</b> {children && <span className="text-moss">{children}</span>}
    </Tag>
  );
}
