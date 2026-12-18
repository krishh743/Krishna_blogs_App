interface HeaderData {
  title: string;
  paragraph: string;
}

interface AboutData {
  paragraph: string;
  Why: string[];
  Why2: string[];
}

interface ServiceItem {
  icon: string;
  name: string;
  text: string;
}

interface ContactData {
  address: string;
  phone: string;
  email: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

interface FeatureItem {
  icon: string;
  title: string;
  text: string;
}

interface PageData {
  Header: HeaderData;
  About: AboutData;
  Services: ServiceItem[];
  Contact: ContactData;
  Features: FeatureItem[];
}


export const pageData : PageData ={
  "Header": {
    "title": "We are care for you.",
    "paragraph": "Discover ideas, perspectives, and practical insights across a wide range of topics. Find stories that inform, inspire curiosity, and offer something useful for everyday life."
  },
  "About": {
    "paragraph": "Our platform brings readers and writers together around ideas from every field. Readers can sign in to explore and enjoy a wide range of blog posts, while writers can create and share their own work. Dedicated admin tools help keep posts and the platform organized, making it easier for everyone to discover, publish, and manage content.",
    "Why": [
      "Find your next great read across a world of topics",
      "Sign in and make every visit your own",
      "See the world through fresh perspectives and new voices",
      "Enjoy stories that inform, inspire, and stay with you"
    ],
    "Why2": [
      "Give your ideas a voice and share them with readers",
      "Keep your writing and published posts in one place",
      "Manage blog content with dedicated admin tools",
      "Join a community where great ideas find an audience"
    ]
  },

  "Services": [
    {
      "icon": "fa fa-wordpress",
      "name": "Discover & Read",
      "text": "Explore blog posts across a wide range of topics and find ideas worth coming back to."
    },
    {
      "icon": "fa fa-cart-arrow-down",
      "name": "Write & Publish",
      "text": "Turn your ideas into blog posts and share your perspective with readers."
    },
    {
      "icon": "fa fa-cloud-download",
      "name": "Reader Accounts",
      "text": "Sign up or log in to stay connected with the blogs and ideas that interest you."
    },
    {
      "icon": "fa fa-language",
      "name": "Browse by Category",
      "text": "Find posts more easily with blogs organized around topics and interests."
    },
    {
      "icon": "fa fa-plane",
      "name": "Admin Content Tools",
      "text": "Help keep the platform organized by managing blog posts from the admin area."
    },
    {
      "icon": "fa fa-pie-chart",
      "name": "Easy to Explore",
      "text": "Move between articles, categories, and key pages in a clear, reader-friendly experience."
    }
  ],

  "Contact": {
    "address": "Delhi, Chhatarpur",
    "phone": "9118575852",
    "email": "krishnakushwaha743@gmail.com",
    "facebook": "fb.com",
    "twitter": "twitter.com",
    "youtube": "youtube.com"
  },
  "Features": [
    {
      "icon": "fa fa-comments-o",
      "title": "Explore Every Topic",
      "text": "Find engaging reads, fresh perspectives, and useful ideas across a wide range of subjects."
    },
    {
      "icon": "fa fa-bullhorn",
      "title": "Write & Share",
      "text": "Create blog posts and publish your ideas for readers to discover."
    },
    {
      "icon": "fa fa-group",
      "title": "Reader & Writer Accounts",
      "text": "Sign up or log in to connect with the blogs and ideas that matter to you."
    },
    {
      "icon": "fa fa-magic",
      "title": "Admin Content Management",
      "text": "Manage blog posts and keep platform content organized from the admin area."
    }
  ]

}

// env data
// # Copy this file to .env.local and replace these placeholders.
// MONGODB_URI=mongodb+srv://krishnakushwaha743_db_user:IujO7GDDOX8njmn7@cluster0.hdkkii4.mongodb.net/
// NEXTAUTH_SECRET=J3U83WENJDNKJNDKJEWND923I
// NEXTAUTH_URL=http://localhost:3000


// # Pas-IujO7GDDOX8njmn7

// # Copy this file to .env.local and replace these placeholders.
// MONGODB_URI=mongodb+srv://krishnakushwaha743_db_user:IujO7GDDOX8njmn7@cluster0.hdkkii4.mongodb.net/
// NEXTAUTH_SECRET=J3U83WENJDNKJNDKJEWND923I
// NEXTAUTH_URL=http://localhost:3000


// # Pas-IujO7GDDOX8njmn7


