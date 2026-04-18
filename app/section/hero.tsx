import Image from "next/image";

export default function Hero() {
  return (
    <div className="w-full flex flex-col items-center pt-10 gap-y-5">
      <Image
        src="https://pet-health-content-media.chewy.com/wp-content/uploads/2024/09/11171429/202105shiba-inu-1214044812-scaled-1.jpg"
        alt="hero"
        width={400}
        height={400}
        className="w-72 h-72 rounded-full"
      />
      <h1 className="font-bold text-3xl">Pramudya Diagusta</h1>
      <p className="w-full max-w-xl text-center">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque pariatur
        magnam mollitia minus, quibusdam quasi cum ducimus inventore magni rem
        cumque laudantium facere. Assumenda quibusdam magnam ratione, minima
        aspernatur molestias?
      </p>
    </div>
  );
}
