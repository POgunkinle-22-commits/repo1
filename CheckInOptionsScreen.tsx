import React from 'react'
import { ChevronLeft, QrCode, KeyRound, Camera } from 'lucide-react'
import { motion } from 'framer-motion'
interface CheckInOptionsScreenProps {
  onBack: () => void
  onScan: () => void
  onMap: () => void
}
export function CheckInOptionsScreen({
  onBack,
  onScan,
  onMap,
}: CheckInOptionsScreenProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      exit={{
        opacity: 0,
        x: -20,
      }}
      className="flex flex-col h-full bg-white"
    >
      <div className="flex items-center p-4 border-b border-gray-100">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-900 ml-2">Check-In</h1>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-6 flex flex-col items-center">
        <p className="text-gray-600 mb-8 text-center">
          You're near{' '}
          <span className="font-bold text-gray-900">Library LB-03</span>
        </p>

        <div className="w-full max-w-xs space-y-8">
          {/* Scan Option */}
          <div className="flex flex-col items-center space-y-4">
            <button
              onClick={onScan}
              className="w-full bg-white border-2 border-gray-200 rounded-2xl p-6 flex flex-col items-center hover:border-purple-500 hover:bg-purple-50 transition-all group"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-white">
                <QrCode
                  size={32}
                  className="text-gray-600 group-hover:text-purple-600"
                />
              </div>
              <span className="font-bold text-gray-800 group-hover:text-purple-700">
                Scan QR Code
              </span>
              <span className="text-xs text-gray-500 mt-1">
                Located on the door
              </span>
            </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">
              OR
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Manual Code Option */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full bg-white border-2 border-gray-200 rounded-2xl p-6 flex flex-col items-center">
              <span className="font-medium text-gray-600 mb-3">
                Enter room code:
              </span>
              <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-300 w-full justify-center">
                <KeyRound size={18} className="text-gray-400" />
                <span className="font-mono text-xl font-bold text-gray-800 tracking-widest">
                  LB-03
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto w-full pt-8">
          <button
            onClick={onMap}
            className="w-full bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-xl shadow-sm hover:bg-gray-50 mb-6"
          >
            How do I get there?
          </button>

          <p className="text-center text-sm text-gray-500">
            Check-In Time remaining:{' '}
            <span className="font-mono font-bold text-red-500">8:43</span>
          </p>
        </div>
      </div>
    </motion.div>
  )
}
