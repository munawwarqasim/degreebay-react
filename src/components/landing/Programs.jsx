import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ugPrograms = [
  { name: 'BA (History, Economics, Politics)', y1: 8250, y2: 7250, y3: 7250, total: 22750, path: '/course/ba-hep' },
  { name: 'B.Com', y1: 8250, y2: 7250, y3: 7250, total: 22750, path: '/course/bcom' },
  { name: 'BBA', y1: 18760, y2: 18550, y3: 18550, total: 55860, path: '/course/bba' },
  { name: 'BCA', y1: 22500, y2: 22000, y3: 22000, total: 66500, path: '/course/bca' },
];

const pgPrograms = [
  { name: 'M.Com', y1: 10350, y2: 9350, total: 19700, path: '/course/mcom' },
  { name: 'MA Political Science', y1: 10350, y2: 9350, total: 19700, path: '/course/ma-political-science' },
  { name: 'MA Economics', y1: 10350, y2: 9350, total: 19700, path: '/course/ma-economics' },
  { name: 'MA English', y1: 10350, y2: 9350, total: 19700, path: '/course/ma-english' },
  { name: 'MHRM', y1: 14550, y2: 13550, total: 28100, path: '/course/mhrm' },
  { name: 'MA Journalism & Mass Comm.', y1: 11400, y2: 10400, total: 21800, path: '/course/ma-journalism-mass-communication' },
  { name: 'MA Education', y1: 18950, y2: 18740, total: 37690, path: '/course/ma-education' },
  { name: 'MSW (Social Work)', y1: 13600, y2: 11600, total: 25200, path: '/course/msw-social-work' },
  { name: 'MSc Mathematics', y1: 42800, y2: 39800, total: 82600, path: '/course/msc-mathematics' },
];

const formatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });

const ProgramTable = ({ programs, type }) => {
  const isUg = type === 'ug';
  const headers = isUg ? ['Program', 'Year 1', 'Year 2', 'Year 3', 'Total Fee', ''] : ['Program', 'Year 1', 'Year 2', 'Total Fee', ''];

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <motion.thead 
          className="bg-primary/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <tr>
            {headers.map(header => (
              <th key={header} className="p-4 font-bold text-primary uppercase tracking-wider text-sm">{header}</th>
            ))}
          </tr>
        </motion.thead>
        <tbody className="divide-y divide-border">
          {programs.map((prog, index) => (
            <motion.tr 
              key={index} 
              className="hover:bg-primary/5 transition-colors"
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={index}
            >
              <td className="p-4 font-medium text-foreground">{prog.name}</td>
              <td className="p-4 text-muted-foreground">{formatter.format(prog.y1)}</td>
              <td className="p-4 text-muted-foreground">{formatter.format(prog.y2)}</td>
              {isUg && <td className="p-4 text-muted-foreground">{formatter.format(prog.y3)}</td>}
              <td className="p-4 font-semibold text-foreground">{formatter.format(prog.total)}</td>
              <td className="p-4 text-right">
                <Button variant="ghost" className="text-primary hover:text-white hover:bg-primary/80 group" asChild>
                    <Link to={prog.path}>Enquire <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" /></Link>
                </Button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


const Programs = () => {
  return (
    <section id="programs" className="py-20 bg-background dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">
            Our Academic Programs
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive range of UGC-compliant undergraduate and postgraduate programs.
          </p>
        </motion.div>
        
        <Tabs defaultValue="ug" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-secondary border border-border p-1 rounded-lg">
            <TabsTrigger value="ug" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg py-2.5 transition-all duration-300">Undergraduate (UG)</TabsTrigger>
            <TabsTrigger value="pg" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg py-2.5 transition-all duration-300">Postgraduate (PG)</TabsTrigger>
          </TabsList>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.2 }}
             transition={{ duration: 0.6 }}
          >
            <TabsContent value="ug" className="mt-8 bg-card border border-border rounded-lg overflow-hidden shadow-xl shadow-black/5">
              <ProgramTable programs={ugPrograms} type="ug" />
            </TabsContent>
            <TabsContent value="pg" className="mt-8 bg-card border border-border rounded-lg overflow-hidden shadow-xl shadow-black/5">
              <ProgramTable programs={pgPrograms} type="pg" />
            </TabsContent>
          </motion.div>
        </Tabs>
      </div>
    </section>
  );
};

export default Programs;