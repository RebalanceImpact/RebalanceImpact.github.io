import { motion } from 'framer-motion';
import { Card } from '../../ui';

/**
 * Four numbered steps on a line, as in "How We Work" on Core Services.
 * steps: [{ step, title, description }]. Sits on a sand-light section.
 */
const ProcessSteps = ({ steps }) => (
  <div className="relative">
    <div aria-hidden="true" className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-sandstone" />
    <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((item, index) => (
        <motion.li
          key={item.step}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          className="relative flex flex-col"
        >
          <div className="w-12 h-12 rounded-full bg-forest-deep text-white font-bold flex items-center justify-center mx-auto mb-4 relative z-10 ring-8 ring-sand-light">
            {item.step}
          </div>
          <Card variant="default" padding="default" className="text-center flex-1">
            <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">{item.title}</h3>
            <p className="text-charcoal-light text-sm leading-relaxed">{item.description}</p>
          </Card>
        </motion.li>
      ))}
    </ol>
  </div>
);

export default ProcessSteps;
