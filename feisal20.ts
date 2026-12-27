interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdi Noor Abdullahi",
  location: "Dagahaley, Dadaab, Kenya",
  goals: [
    "become a skilled software developer",
    "improve my full-stack development skills",
    "build useful software projects for my community",
  ],
  githubUrl: "https://github.com/Abdinoor20",
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am based in ${member.location}, and my goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
