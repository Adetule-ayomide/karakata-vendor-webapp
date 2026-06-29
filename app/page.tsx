"use client";

import Image from "next/image";
import { Button } from "@/components/Button";
import {
  CoinsIcon,
  PackageIcon,
  StorefrontIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useRouter } from "next/navigation";

function WelcomeVendor() {
  const router = useRouter();

  const setUpList = [
    {
      id: 1,
      title: "Set up your store",
      description: "customize your brand",
      icon: <StorefrontIcon size={32} color="white" />,
    },
    {
      id: 2,
      title: "List products",
      description: "Reach millions of buyers",
      icon: <PackageIcon size={32} color="white" />,
    },
    {
      id: 3,
      title: "Get paid",
      description: "Fast, secure pay out",
      icon: <CoinsIcon size={32} color="white" />,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2 p-8 space-x-4">
      <div className="hidden lg:block relative">
        <Image
          src={"/images/auth-img.png"}
          alt="vendor welcome image"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          className="object-cover rounded-lg"
        />
      </div>

      <div className="flex justify-center items-center">
        <div className="w-full sm:w-5/6 md:w-4/6 lg:w-3/4 flex flex-col justify-center space-y-6">
          <div className="relative w-39 h-14">
            <Image
              src={"/icons/kk-logo.png"}
              alt="karakata logo"
              fill
              sizes="160px 48px"
              priority
              className="object-contain"
            />
          </div>

          <div className="space-y-6">
            <h1 className="text-[30px] md:text-[40px] font-bold text-black leading-tight">
              Start selling online with zero hassle
            </h1>

            <p className="text-[18px] text-black">
              Create your account, set up your store, and start reaching
              customers who are ready to buy.
            </p>
          </div>

          <div className="space-y-4">
            {setUpList.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-2">
                <div className="w-14 h-14 bg-kk-green rounded-md flex justify-center items-center">
                  {item.icon}
                </div>
                <div className="space-y-0.5">
                  <h2 className="text-lg font-medium text-black">
                    {item.title}
                  </h2>
                  <p className="text-kk-text text-[15px]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full sm:pt-5">
            <Button
              onClick={() => router.push("/sign-up")}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Start Your Journey
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeVendor;
