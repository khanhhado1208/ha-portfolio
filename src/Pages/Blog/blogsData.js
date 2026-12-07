export const blogsData = [
  {
    id: "1",
    title: "Statistical Analysis of Living Habits",
    excerpt: "A comprehensive analysis of living habits based on data by using Jupyter Lab.",
    date: "November 23, 2024",
    thumbnail: "https://skillfine.com/wp-content/uploads/2023/03/4.jpg",
    htmlPath: `${import.meta.env.BASE_URL}files/report.html`,
    
    fileDownloads: [
      {
        fileName: "habits.data",
        filePath: `${import.meta.env.BASE_URL}files/habits.data`,
      },
      {
        fileName: "habits.txt",
        filePath: `${import.meta.env.BASE_URL}files/habits.txt`,
      },
    ],
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/statistical-data-analysis",
      },
    ],
  },
  {
    id: "2",
    title: "Bayesian Probabilistic Programming in R",
    excerpt: "A simple Bayesian probabilistic practice project in R.",
    date: "December 5, 2024",
    thumbnail: "https://s1.adlibris.com/images/2711552/bayesian-data-analysis.jpg",
    htmlPath: `${import.meta.env.BASE_URL}files/bayesian_report.html`,
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/Bayesian-Probabilistic-programming",
      },
    ],
  },
  {
    id: "3",
    title: "Top U.S YouTubers Analytics Project",
    excerpt: "Using Python and SQL for Data Handling Practice, and Power BI for Interactive Visualization",
    date: "January 25, 2025",
    thumbnail: "https://raw.githubusercontent.com/khanhhado1208/top_us_youtubers_2024/refs/heads/main/dashboard.png",
    htmlPath: `${import.meta.env.BASE_URL}files/blog3.html`,
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/top_us_youtubers_2024.git",
      },
    ],
    demoLink: "https://youtu.be/uVtytVN5Q6Q",
  },
  {
    id: "4",
    title: "Muffin vs Chihuahua Image Classification",
    excerpt: "A simple but fun deep learning project where I built a CNN with TensorFlow/Keras to classify images of muffins vs. chihuahuas. The model was trained with data augmentation and evaluated using accuracy, ROC curve, confusion matrix, and threshold tuning.",
    date: "September 2, 2025",
    thumbnail: "https://cdn-media-1.freecodecamp.org/images/1*bt-E2YcPafjiPbZFDMMmNQ.jpeg",
    htmlPath: `${import.meta.env.BASE_URL}files/blog4.html`,
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/Muffin-vs-Chihuahua-Image-classification",
      },
    ],
  },
  {
    id: "5",
    title: "CNN Weather Classification with VGG19",
    excerpt: "Multi-class Weather Classification using Transfer Learning (VGG19). Implemented a CNN model using VGG19 to classify weather conditions (Cloudy, Rain, Shine, Sunrise).",
    date: "February 17, 2025",
    thumbnail: "https://www.researchgate.net/profile/Manuel-Lagunas/publication/325642953/figure/fig3/AS:635087276216320@1528428014281/Architecture-of-the-network-VGG19-The-network-has-16-convolutions-with-ReLUs-NH10.png",
    htmlPath: `${import.meta.env.BASE_URL}files/blog5.html`,
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/CNN-Weather-Classification-with-VGG19",
      },
    ],
  },
  {
    id: "6",
    title: "Cat Detection with TensorFlow Object Detection API",
    excerpt: "I built a custom object detection model using TensorFlow’s Object Detection API to detect cats. Using a small dataset of 200 labeled images, I fine-tuned a Faster R-CNN ResNet101 model and achieved 100% accuracy on the test set. Training was tracked with TensorBoard and inference was integrated in a Jupyter notebook.",
    date: "March 04, 2025",
    thumbnail: "https://www.vision-ary.net/wp-content/uploads/2016/01/VISIONARY_cats_LBP_HOG.jpg",
    htmlPath: `${import.meta.env.BASE_URL}files/blog6.html`,
    sourceCode: [
      {
        fileName: "Source Code on GitHub",
        filePath: "https://github.com/khanhhado1208/Cat-Detection-with-TensorFlow-Object-Detection-API",
      },
    ],
  },
];