function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const textAlign = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`mb-10 flex flex-col gap-3 ${textAlign}`}>
      <span className="pill">{eyebrow}</span>
      <h2 className="max-w-2xl text-3xl font-black tracking-tight text-base-content sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-7 text-base-content/70">{description}</p>
    </div>
  );
}

export default SectionTitle;
