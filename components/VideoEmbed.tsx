type VideoEmbedProps = {
  title: string;
  embedUrl: string;
};

export function VideoEmbed({ title, embedUrl }: VideoEmbedProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/70 shadow-glow">
      <div className="aspect-video bg-[#111]">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
    </div>
  );
}
