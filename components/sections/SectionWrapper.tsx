type SectionWrapperProps = {
  children: React.ReactNode;
  id: string;
};
export default function SectionWrapper({ children, id }: SectionWrapperProps) {
  return (
    <article
      id={id}
      className="glass-card scroll-mt-24 text-foreground p-6 md:p-7 rounded-2xl transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-500/5"
    >
      {children}
    </article>
  );
}
