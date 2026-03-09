/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Globe, Github, Rocket, ExternalLink } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 selection:bg-emerald-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-2xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl">
              <Globe className="w-12 h-12 text-emerald-400" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Hello World.
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-md mx-auto leading-relaxed">
            Your journey into the digital frontier starts here. This simple site is ready to be deployed to the world.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-sm text-zinc-400">
            <Rocket className="w-4 h-4" />
            <span>Ready for Deployment</span>
          </div>
        </motion.div>
      </main>

      <footer className="fixed bottom-8 left-0 right-0 flex justify-center px-6">
        <div className="flex items-center gap-6 text-zinc-500 text-sm">
          <a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <span className="w-1 h-1 rounded-full bg-zinc-800" />
          <a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
            <ExternalLink className="w-4 h-4" />
            Netlify
          </a>
        </div>
      </footer>
    </div>
  );
}
