import { Play } from "lucide-react";

export function VideoTour() {
  return (
    <section
      className="bg-cover bg-center py-20 px-5"
      style={{ backgroundImage: "url('/images/patewood-lobby-1800.jpg')" }}
    >
      <div className="bg-[#f0f7fa] max-w-[700px] mx-auto p-10">
        <h2 className="text-center text-[36px] font-bold text-[#1e5f7a] mb-6">
          Take a Video Tour of Arrowhead Post Acute
        </h2>
        <div className="aspect-video relative">
          <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#1e5f7a] rounded-full flex items-center justify-center">
              <Play className="text-white w-7 h-7 fill-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
