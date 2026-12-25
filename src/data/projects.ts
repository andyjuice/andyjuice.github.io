/**
 * Code portfolio entries — kept in data so copy edits do not touch component logic.
 */
export type Project = {
  id: string;
  title: string;
  summary: string;
  repositoryUrl: string;
  repositoryLabel: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'aiso',
    title: '1. Aiso',
    summary:
      '(May 2020 - Present) Aiso (Japanese: 愛想) was a web app (react, python/azure) designed to connect university alumni with current students seeking housing. A poor man\'s airbnb with the simplicity (that is, lack of a middle man) of craigslist, we built Aiso with the intent of being a platform of individuals to connect within their universities. Former and current students are able to post and find listings for roommates, offer housing, and fulfill any other housing-related needs.',
    repositoryUrl: 'https://github.com/shivamjindal/covid-help',
    repositoryLabel: 'Visit our Repository Here',
  },
  {
    id: 'just-for-play',
    title: '2. Just for Play',
    summary:
      '(Aug - Dec 2019) Just For Play was a web app (react, flask) designed to connect shared interest groups at a university together. Designed for CS316, Introduction to Databases, course.',
    repositoryUrl: 'https://github.com/andyjuice/justforplay-react',
    repositoryLabel: 'Visit our Repository Here',
  },
  {
    id: 'jsawaa',
    title: '3. JSAWAA',
    summary:
      '(Aug 2018 - May 2019) JSAWAA is a algorithm visualization tool built for Professor Susan Rodger\'s course, "Mathematical Foundations of Computer Science". Using a custom scripting language, students can use the online IDE to visualize algorithms in the form of lines and shapes.',
    repositoryUrl: 'https://github.com/andyjuice/jsawaa',
    repositoryLabel: 'Visit my Repository Here',
  },
];