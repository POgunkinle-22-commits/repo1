import React, { useState } from 'react'
import { ChevronLeft, ChevronDown, ChevronUp, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
interface FilterScreenProps {
  onBack: () => void
  onApply: () => void
}
type FilterSection =
  | 'software'
  | 'area'
  | 'availability'
  | 'pcType'
  | 'accessibility'
export function FilterScreen({ onBack, onApply }: FilterScreenProps) {
  const [expandedSection, setExpandedSection] = useState<FilterSection | null>(
    'software',
  )
  const [selectedSoftware, setSelectedSoftware] = useState<string[]>([
    'Visual Studio',
  ])
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([
    'Available Now',
  ])
  const toggleSection = (section: FilterSection) => {
    setExpandedSection(expandedSection === section ? null : section)
  }
  const toggleSoftware = (item: string) => {
    if (selectedSoftware.includes(item)) {
      setSelectedSoftware(selectedSoftware.filter((i) => i !== item))
    } else {
      setSelectedSoftware([...selectedSoftware, item])
    }
  }
  const toggleAvailability = (item: string) => {
    if (selectedAvailability.includes(item)) {
      setSelectedAvailability(selectedAvailability.filter((i) => i !== item))
    } else {
      setSelectedAvailability([...selectedAvailability, item])
    }
  }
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
      {/* Header */}
      <div className="flex items-center p-4 border-b border-gray-100">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-900 ml-2">filter By</h1>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="flex">
          {/* Filter List */}
          <div className="w-full">
            {/* Software Needed Section */}
            <FilterSection
              title="Software Needed"
              isExpanded={expandedSection === 'software'}
              onToggle={() => toggleSection('software')}
              hasSelection={selectedSoftware.length > 0}
            >
              <div className="space-y-3 p-4 bg-white">
                {['Visual Studio', 'Matlab', 'AutoCAD', 'SPSS'].map((item) => (
                  <label
                    key={item}
                    className="flex items-center space-x-3 cursor-pointer"
                  >
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center ${selectedSoftware.includes(item) ? 'bg-purple-600 border-purple-600' : 'border-gray-300'}`}
                    >
                      {selectedSoftware.includes(item) && (
                        <Check size={14} className="text-white" />
                      )}
                    </div>
                    <span className="text-gray-700">{item}</span>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={selectedSoftware.includes(item)}
                      onChange={() => toggleSoftware(item)}
                    />
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* Area Section */}
            <FilterSection
              title="Area"
              isExpanded={expandedSection === 'area'}
              onToggle={() => toggleSection('area')}
            >
              <div className="p-4 text-gray-500 text-sm">Area options...</div>
            </FilterSection>

            {/* Availability Section */}
            <FilterSection
              title="Availability"
              isExpanded={expandedSection === 'availability'}
              onToggle={() => toggleSection('availability')}
              hasSelection={selectedAvailability.length > 0}
            >
              <div className="space-y-3 p-4 bg-white">
                {[
                  'Available Now',
                  'Ending soon (≤ 15 mins)',
                  'Walk - in (no booking)',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center space-x-3 cursor-pointer"
                  >
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center ${selectedAvailability.includes(item) ? 'bg-purple-600 border-purple-600' : 'border-gray-300'}`}
                    >
                      {selectedAvailability.includes(item) && (
                        <Check size={14} className="text-white" />
                      )}
                    </div>
                    <span className="text-gray-700">{item}</span>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={selectedAvailability.includes(item)}
                      onChange={() => toggleAvailability(item)}
                    />
                  </label>
                ))}

                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded border border-gray-300"></div>
                  <span className="text-gray-700">Available at</span>
                  <div className="flex items-center space-x-1 border border-gray-300 rounded px-2 py-1">
                    <span className="text-sm">14:00</span>
                  </div>
                </div>
              </div>
            </FilterSection>

            {/* PC Type Section */}
            <FilterSection
              title="PC Type"
              isExpanded={expandedSection === 'pcType'}
              onToggle={() => toggleSection('pcType')}
            >
              <div className="p-4 text-gray-500 text-sm">
                PC Type options...
              </div>
            </FilterSection>

            {/* Accessibility Section */}
            <FilterSection
              title="Accessibility"
              isExpanded={expandedSection === 'accessibility'}
              onToggle={() => toggleSection('accessibility')}
            >
              <div className="p-4 text-gray-500 text-sm">
                Accessibility options...
              </div>
            </FilterSection>
          </div>

          {/* Decorative Side Pattern */}
          <div className="w-12 bg-white border-l border-gray-100 relative overflow-hidden hidden sm:block">
            <div className="absolute inset-0 opacity-10">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-px bg-black w-[200%] -rotate-45 transform origin-top-left"
                  style={{
                    top: `${i * 20}px`,
                    left: '-50%',
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Apply Button */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={onApply}
          className="w-full bg-purple-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-purple-700 active:scale-[0.98] transition-all"
        >
          Apply Filters
        </button>
      </div>
    </motion.div>
  )
}
function FilterSection({
  title,
  isExpanded,
  onToggle,
  children,
  hasSelection,
}: {
  title: string
  isExpanded: boolean
  onToggle: () => void
  children: React.ReactNode
  hasSelection?: boolean
}) {
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-4 transition-colors ${isExpanded ? 'bg-white' : 'bg-gray-50'}`}
      >
        <div className="flex items-center">
          <div
            className={`w-4 h-4 rounded-full border mr-3 flex items-center justify-center ${hasSelection ? 'bg-purple-600 border-purple-600' : 'border-gray-400'}`}
          >
            {hasSelection && <Check size={10} className="text-white" />}
          </div>
          <span
            className={`font-medium ${isExpanded ? 'text-gray-900' : 'text-gray-600'}`}
          >
            {title}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp size={20} className="text-gray-400" />
        ) : (
          <ChevronDown size={20} className="text-gray-400" />
        )}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: 'auto',
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            className="overflow-hidden bg-white"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
