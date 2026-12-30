/*
  ALL WEBSITE CONTENT LIVES HERE.
  Edit the text between the quotation marks, save, and refresh the page.
  Leave a field as "" when you have nothing for it, and the page will adapt.
  Everything below is SAMPLE CONTENT until you replace it. See README.md for help.
*/
window.CSI_CONTENT = {
  intro: {
    text: "A shared space for our research, people, and ideas.",
    note: "Provisional draft copy", // set to "" to hide

    // Put the team photo in the images folder, then write: photo: "images/team.jpg"
    photo: "",
    photoDescription: "The CSI research team", // describe the photo for people who cannot see it
  },

  // Small notes under the headings. Set to "" once the content is real.
  notes: {
    news: "Sample updates with example dates.",
    people: "Sample members shown.",
    research: "Placeholder descriptions, to be supplied by the team.",
  },

  // Dates are written year-month-day. The newest item is shown first.
  // The home page shows three. An "All news" link appears when there are more.
  // link: optional web address. Without one, the headline opens the full entry on the news page.
  news: [
    {
      id: "publication", // short, unique, no spaces
      title: "Research publication announcement",
      date: "2026-12-15",
      summary: "A short summary and link to the publication.",
      body: "Sample entry. Use this space for the full announcement: what the paper is about, who wrote it, and where to read it.",
      image: "",
      imageDescription: "",
      link: "",
    },
    {
      id: "new-members",
      title: "Welcome our newest team members",
      date: "2026-12-08",
      summary: "Introduce new members and their research interests.",
      body: "Sample entry. Use this space to introduce each new member and what they will be working on.",
      image: "",
      imageDescription: "",
      link: "",
    },
    {
      id: "lab-talk",
      title: "Upcoming lab talk",
      date: "2026-12-01",
      summary: "Share the speaker, topic, and event details.",
      body: "Sample entry. Use this space for the speaker, topic, time, and place.",
      image: "",
      imageDescription: "",
      link: "",
    },
  ],

  // website: optional. With one, the name becomes a link. Without one, it is plain text.
  // group: optional, for example "Faculty". Use the names listed in memberGroups.
  memberGroups: ["Faculty", "Graduate students", "Undergraduate researchers", "Alumni"],
  members: [
    {
      name: "Sample Member One",
      role: "Principal Investigator",
      affiliation: "Affiliation",
      interests: "Short research-interest line",
      photo: "",
      website: "sample-profile.html",
      email: "",
      publications: "",
      scholar: "",
      group: "",
    },
    {
      name: "Sample Member Two",
      role: "Graduate Researcher",
      affiliation: "Affiliation",
      interests: "Short research-interest line",
      photo: "",
      website: "sample-profile.html",
      email: "",
      publications: "",
      scholar: "",
      group: "",
    },
    {
      name: "Sample Member Three",
      role: "Undergraduate Researcher",
      affiliation: "Affiliation",
      interests: "Short research-interest line",
      photo: "",
      website: "",
      email: "",
      publications: "",
      scholar: "",
      group: "",
    },
  ],

  // link: optional project web address.
  research: [
    { title: "Research area 01", summary: "A short description of this research area will go here.", link: "" },
    { title: "Research area 02", summary: "A short description of this research area will go here.", link: "" },
    { title: "Research area 03", summary: "A short description of this research area will go here.", link: "" },
  ],

  contact: {
    email: "", // for example "lab@university.edu"
  },

  previewNote: "Concept preview · Sample content", // set to "" when the site is real
};
