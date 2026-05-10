import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Newspaper, FileText } from 'lucide-react';
import DownloadButton from '@/components/common/DownloadButton';
import { BROCHURE_CONFIG } from '@/config/brochure';

const mediaItems = [
  {
    id: 1,
    title: "Online Degrees Now Equivalent to Regular Degrees, says UGC",
    source: "Asianet News",
    date: "10-09-2022",
    fileUrl: "https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/4b2791bb3d9f722a757a43cdc46882b2.jpg",
    fileName: "UGC Online Degree Equivalence - Asianet News.jpg",
    description: "The University Grants Commission (UGC) has officially recognized online degrees as equivalent to their on-campus counterparts, a landmark decision that validates the quality and credibility of online education in India."
  },
  {
    id: 2,
    title: "UGC Greenlights Equivalence for Online Courses",
    source: "Media One",
    date: "09-09-2022",
    fileUrl: "https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/51c75d6c06aa06ccd7001f9edbf2c815.jpg",
    fileName: "UGC Equivalence for Online Courses - Media One.jpg",
    description: "In a significant move for higher education, the UGC has announced that degrees from online courses will hold the same value as traditional degrees, opening up new avenues for students across the country."
  },
  {
    id: 3,
    title: "Kerala PSC Confirms Recognition of Online Degrees",
    source: "Kerala PSC",
    date: "22-06-2022",
    fileUrl: "https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/1497a7b79011487155a8a910df84027b.jpg",
    fileName: "Kerala PSC Recognition of Online Degrees.jpg",
    description: "The Kerala Public Service Commission has affirmed that degrees awarded by UGC-approved online programs are valid for government employment, ensuring equal opportunity for all graduates."
  },
  {
    id: 4,
    title: "Edulease EdTech Official Brochure",
    source: "Edulease EdTech",
    date: "15-07-2024",
    fileType: 'application/pdf',
    description: "Download our official brochure to learn more about our programs, vision, and the future of online education. All the information you need in one convenient document.",
    fileUrl: BROCHURE_CONFIG.URL,
    fileName: BROCHURE_CONFIG.DOWNLOAD_NAME,
  }
];

const MediaPage = () => {
  return (
    <>
      <Helmet>
        <title>Media & Downloads - Edulease EdTech</title>
        <meta name="description" content="See what the media is saying about online degree recognition and download official documents. Stay informed with our latest media coverage and resources." />
      </Helmet>
      <div className="pt-32 pb-20 bg-background bg-grid-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
              <Newspaper className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
              Media & <span className="text-primary">Downloads</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Highlighting the growing recognition of online education and providing key resources.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-1 gap-8">
            {mediaItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-card rounded-xl border border-border overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="grid md:grid-cols-5 items-center">
                  <div className="md:col-span-2 h-full">
                    {item.fileType === 'application/pdf' ? (
                       <div className="w-full h-full bg-muted/30 flex items-center justify-center p-8">
                         <FileText className="h-24 w-24 text-primary/50" />
                      </div>
                    ) : (
                      <img src={item.fileUrl} alt={item.title} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="md:col-span-3 p-6">
                    <p className="text-sm font-semibold text-primary mb-2">{item.source} - {item.date}</p>
                    <h2 className="text-2xl font-bold text-foreground mb-3">{item.title}</h2>
                    <p className="text-muted-foreground mb-6">{item.description}</p>
                    <DownloadButton 
                      fileUrl={item.fileUrl} 
                      fileName={item.fileName}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MediaPage;