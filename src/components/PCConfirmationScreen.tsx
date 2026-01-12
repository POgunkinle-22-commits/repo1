import React from 'react'
import { Check, Calendar, AlertTriangle, X } from 'lucide-react'
import { motion } from 'framer-motion'

interface PCConfirmationScreenProps {
  onCancel: () => void
}

export function PCConfirmationScreen({ onCancel }: PCConfirmationScreenProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{ duration: 0.2 }}
      className="flex flex-col min-h-screen bg-white"
    >
      {/* Header */}
      <div className="flex items-center p-4">
        <button
          onClick={onCancel}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
        >
          <X size={24} />
        </button>
        <span className="ml-2 font-medium text-gray-500">Confirmation</span>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pt-8 pb-24 overflow-y-auto">
        {/* Success Circle */}
        <div className="w-24 h-24 rounded-full border-2 border-gray-800 flex items-center justify-center mb-6">
          <Check size={48} className="text-gray-800" strokeWidth={1.5} />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          PC #14 Booked!
        </h1>
        <p className="text-lg text-gray-600 font-medium mb-1">Building ~~~</p>

        <div className="w-16 h-0.5 bg-gray-300 my-4"></div>

        {/* Warning Card */}
        <div className="w-full border border-gray-300 rounded-lg p-4 mb-8 flex items-start">
          <AlertTriangle
            className="text-gray-500 shrink-0 mt-0.5 mr-3"
            size={20}
          />
          <p className="text-sm text-gray-700 leading-relaxed font-medium">
            Check in within 15 min of start time or booking is released
          </p>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <button className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-800 text-gray-900 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <span>Add to Calendar</span>
          </button>

          <button className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-800 text-gray-900 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <span>Save PC</span>
          </button>

          <button
            onClick={onCancel}
            className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-500 font-medium py-3 rounded-lg hover:bg-gray-50 transition-colors mt-4"
          >
            <X size={16} />
            <span>Cancel Booking</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
