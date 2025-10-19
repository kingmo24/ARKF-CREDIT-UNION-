import Link from "next/link";

export default function ProductCTA(props:{
  tag?: string;
  title: string;
  blurb: string;
  href: string;
  action: string;
  icon?: React.ReactNode;
}) {
  const { tag, title, blurb, href, action, icon } = props;
  return (
    <div className="cta rounded-2xl border p-5 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-base font-semibold">{title}</h3>
          {tag && <span className="cta-badge ml-auto">{tag}</span>}
        </div>
        <p className="text-sm text-slate-400">{blurb}</p>
      </div>
      <div className="pt-4">
        <Link href={href} className="btn w-full text-center">{action}</Link>
      </div>
    </div>
  );
}
