export const events = [
  {
    name: "Dance",
    title: "Movement collective",
    day: 1,
    time: "10:00",
    venue: "Culture court",
    detail:
      "A proposed group choreography showcase spanning classical and contemporary styles.",
  },
  {
    name: "Music",
    title: "Sunset sessions",
    day: 2,
    time: "17:00",
    venue: "Main stage",
    detail: "An open-air session for student bands and acoustic ensembles.",
  },
  {
    name: "Culture",
    title: "Roots on stage",
    day: 1,
    time: "14:00",
    venue: "Culture court",
    detail:
      "Folk storytelling and regional performance traditions share the stage.",
  },
  {
    name: "Fashion",
    title: "Runway afterglow",
    day: 2,
    time: "16:00",
    venue: "Main stage",
    detail:
      "A student-designed runway exploring textiles and personal expression.",
  },
  {
    name: "Technology",
    title: "Maker exchange",
    day: 1,
    time: "12:00",
    venue: "Maker studio",
    detail:
      "A proposed hands-on design challenge for collaborative student teams.",
  },
  {
    name: "Sports",
    title: "Field day",
    day: 2,
    time: "09:00",
    venue: "Play field",
    detail:
      "Team games and friendly challenges on the illustrative festival field.",
  },
  {
    name: "Creative arts",
    title: "Open canvas",
    day: 1,
    time: "11:00",
    venue: "Maker studio",
    detail:
      "A collaborative art session exploring colour, pattern and campus life.",
  },
];
export const scenes = [
 ["The university","A student gathering on Sandip University’s Nashik campus."],
 ["Themed days","The 2026 programme included formal, retro and traditional dress days."],
 ["Creative practice","Students entered photography, painting and rangoli competitions in 2026."],
 ["Student performance","The 2026 programme brought dance, drama and music to campus."],
 ["Recognition","A prize ceremony recognised student contributions in 2026."]
];

export const route = [
 ["home","Arrival","sunset","◇"],["journey","Central hall","hall","⌂"],
 ["about","About","rotunda","◎"],["events","Cultural Arena","arena","✧"],["gaming","Gaming Arena","foundry","◇"],["days","Themed days","days","✤"],["competitions","Competition Chamber","foundry","⚙"],["creative","Creative zone","atelier","✎"],
 ["schedule","Schedule Chamber","chamber","◷"],["gallery","Immersive Gallery","archive","▧"],
 ["campus","Campus","campus","⌖"],["partners","Sponsors","council","♧"],["media","Media","press","▤"],["team","Registration","registry","✉"],["contact","Contact Us","arrival","☾"]
] as const;

// Editable festival identity, programme, media and published contact references.
export const festival = {
 name: "Sandipotsav", year: "2027", university: "Sandip University", city: "Nashik",
 hero: "An annual celebration of student culture, creativity and competition.",
 logo: "/festival-mark.svg", accent: "#eac68b", report: "https://www.sandipuniversity.edu.in/blog/events/sandipotsav-2k26/",
 contact: "info@sandipuniversity.edu.in", directions: "https://www.sandipuniversity.edu.in/contact.php",
 social: ["https://www.linkedin.com/company/sandip-university/","https://www.facebook.com/sandipuniversity","https://www.youtube.com/channel/UCDAaVM3kH_Jk7jgSaQj5xFw"],
 archivePhoto: "https://www.sandipuniversity.edu.in/blog/wp-content/uploads/2026/02/s10.jpg",
 gallery: ["Photography & reel making","Painting & mehandi","Rangoli & shayari"],
 artwork: ["dance","arena","tradition","tradition","foundry","sports","rangoli"],
 organizer: {name:"Organizing committee",status:"Appointments pending",image:"council"},
 dayNames: ["Saree & formal day","Monochrome & group day","Bollywood & retro day","Traditional day"],
 dayNotes: ["Photography, one-minute games and reel making opened the historical programme.","Students took part in mehendi and painting competitions.","The programme featured a talent show, rangoli, shayari and antakshari.","Students celebrated traditional dress and the prize presentation."],
 activityNames: ["Painting","Photography","Rangoli"],
 activityNotes: ["Painting appeared alongside mehendi on the second day in 2026.","Photography was part of the first day’s 2026 competitions.","The university lists rangoli among the third day’s 2026 competitions."],
 foundryCopy: "Sandipotsav 2026 included a car and bike show, competitions in art and photography, and a talent show.",
 atelierCopy: "The 2026 edition included photography, mehendi, painting and rangoli. Explore a proposed collaborative art session for the next edition.",
 mediaCopy: "Read the university\u2019s account of the 2026 inauguration, competitions and prize ceremony.",
 registrationCopy: "2027 committee appointments and partner announcements are pending. Explore registration with a sample event choice.",
 campusCopy: "Sandip University is on Trimbak Road, Nashik, Maharashtra. The university uses its amphitheatres for cultural programmes. Specific 2027 venues await announcement.",
 aboutCopy: "Sandipotsav brings students and faculty together through traditional dress, creative competitions and performance. The Nashik campus sits on Trimbak Road, Maharashtra.",
 guests: [] as string[], sponsors: [] as {name:string;logo:string}[], videos: [] as {title:string;src:string}[], events, route
};
export interface RoomDesign {
 color:string; model?:string; pictures?:string[]; form:"stage"|"console"|"machine"|"orbit"|"exhibition"|"colonnade";
}
export const rooms:Record<string,RoomDesign>={
 events:{color:"#ffa65d",model:"ornamental-processional-gate",form:"stage",pictures:["dance","tradition"]},
 gaming:{color:"#69f5ef",form:"console",pictures:["foundry","sports"]},
 competitions:{color:"#ffaf61",model:"industrial-stage",form:"machine",pictures:["foundry","atelier"]},
 schedule:{color:"#8ad4f2",model:"kinetic-orbit-relic",form:"orbit"},
 gallery:{color:"#d6aaf3",model:"violet-exhibition",form:"exhibition",pictures:["dance","tradition","rangoli"]},
 about:{color:"#f2cc92",model:"floating-bronze-pavilions",form:"colonnade",pictures:["campus"]},
 partners:{color:"#cda0fa",model:"violet-exhibition",form:"exhibition"},
 contact:{color:"#a0cfcd",form:"colonnade"}
};
export const gamingModes=[
 {name:"Strategy",description:"A proposed team strategy showcase. Teams would plan their opening, adapt to opponents and review the match together."},
 {name:"Time trial",description:"A proposed individual time-trial format with practice and ranked runs."}
];
