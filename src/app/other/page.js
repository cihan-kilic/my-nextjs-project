import Image from "next/image";
import Link from "next/link";

export default function Other() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <h1>All of my babies</h1>
        <Image
          src="/babies2.jpg"
          alt="My dogs"
          width={500}
          height={500}
          priority
        />

        <Image
          src="/maya.jpg"
          alt="My dog Maya"
          width={250}
          height={250}
          />
          <p>MAYA</p>

          <Image
          src="/mila.jpg"
          alt="My dog Mila"
          width={250}
          height={250}
          />
          <p>MİLA</p>

          <Image
          src="/fındık.jpg"
          alt="My dog Fındık"
          width={250}
          height={250}
          />
          <p>FINDIK</p>
      <p>All three of my babies are very cute!</p>
      <Link href="/" className="text-blue-500 hover:underline">cd benim-next-projem
      Home
      </Link>
    </div>
  );
}