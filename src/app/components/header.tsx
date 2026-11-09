import React from "react";
import { Nav } from "./nav";
import { LinkedinIcon } from "../../../public/linkedin";
import { GithubIcon } from "../../../public/github";
import { EnvelopeIcon } from "../../../public/envelope";

export const Header = () => {
  return (
    <div className="pl-8 pr-8 md:pr-16 md:pt-8 pt-6 flex flex-col">
      <div>
        <h1 className="font-semibold text-title-md  md:text-title-lg text-blue-dark">
          Dimitri Freitas
        </h1>
        <div className="mb-4">
          <span className="px-2 py-1 rounded-[8px] text-white-main bg-linear-to-r from-blue-main to-blue-light">
            Analista de Sistemas
          </span>
        </div>
        <p className="text-sm text-gray-main w-[316px]">
          Faço interfaces limpas e interativas, com foco no usuário.
        </p>
      </div>
      <Nav />
      <div className="mt-auto mb-2">
        <ul className="flex justify-between text-gray-main/60 ">
          <li>
            <a
              href=""
              className="flex items-center gap-1 underline hover:no-underline hover:text-gray-main"
            >
              <LinkedinIcon />
              linkedin
            </a>
          </li>
          <li>
            <a
              href=""
              className="flex items-center gap-1 underline hover:no-underline hover:text-gray-main"
            >
              <GithubIcon />
              github
            </a>
          </li>
          <li>
            <a
              href=""
              className="flex items-center gap-1 underline hover:no-underline hover:text-gray-main"
            >
              <EnvelopeIcon />
              email
            </a>
          </li>
          {/* <li>
            <a href="">instagram</a>
          </li> */}
        </ul>
      </div>
    </div>
  );
};
