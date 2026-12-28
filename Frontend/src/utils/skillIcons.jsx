import React from 'react';
import { BiLogoFlask, BiLogoPostgresql, BiLogoTailwindCss } from 'react-icons/bi';
import { BsJavascript } from 'react-icons/bs';
import {
  FaAws,
  FaBootstrap,
  FaCloud,
  FaCode,
  FaCss3Alt,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJenkins,
  FaLinux,
  FaPython,
  FaServer,
  FaTerminal,
} from 'react-icons/fa';
import { GrDocker, GrReactjs } from 'react-icons/gr';
import { IoIosGitNetwork } from 'react-icons/io';
import { IoLogoNodejs } from 'react-icons/io5';
import { MdOutlineSecurity, MdOutlineWebhook } from 'react-icons/md';
import {
  SiCloudinary,
  SiDjango,
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiJsonwebtokens,
  SiMongodb,
  SiNginx,
  SiPm2,
  SiPostman,
  SiRedis,
  SiRedux,
  SiSqlite,
  SiTypescript,
} from 'react-icons/si';
import { TbInfinity } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

export const SKILL_ICON_MAP = {
  react: <GrReactjs />,
  javascript: <BsJavascript />,
  typescript: <SiTypescript />,
  c: <FaCode />,
  html5: <FaHtml5 />,
  css3: <FaCss3Alt />,
  tailwind: <BiLogoTailwindCss />,
  bootstrap: <FaBootstrap />,
  redux: <SiRedux />,
  nodejs: <IoLogoNodejs />,
  express: <SiExpress />,
  django: <SiDjango />,
  fastapi: <SiFastapi />,
  api: <IoIosGitNetwork />,
  mongodb: <SiMongodb />,
  postgresql: <BiLogoPostgresql />,
  mysql: <SiSqlite />,
  cloudinary: <SiCloudinary />,
  python: <FaPython />,
  flask: <BiLogoFlask />,
  java: <FaJava />,
  linux: <FaLinux />,
  ssh: <FaTerminal />,
  nginx: <SiNginx />,
  pm2: <SiPm2 />,
  git: <FaGitAlt />,
  github: <FaGithub />,
  docker: <GrDocker />,
  jenkins: <FaJenkins />,
  aws: <FaAws />,
  redis: <SiRedis />,
  sonarqube: <MdOutlineSecurity />,
  webhook: <MdOutlineWebhook />,
  githubactions: <SiGithubactions />,
  jwt: <SiJsonwebtokens />,
  cicd: <TbInfinity />,
  queue: <FaServer />,
  security: <MdOutlineSecurity />,
  cloud: <FaCloud />,
  vscode: <VscVscode />,
  postman: <SiPostman />,
  figma: <FaFigma />,
  code: <FaCode />,
};

export const getSkillIcon = (iconKey) => {
  return SKILL_ICON_MAP[iconKey] || <FaCode />;
};
