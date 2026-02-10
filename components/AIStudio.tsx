import React, { useState, useRef } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Sparkles, Video, Map, Image as ImageIcon, X, Loader2, Wand2, Upload, PlayCircle } from 'lucide-react';

interface AIStudioProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tool = 'image-gen' | 'image-edit' | 'video-gen' | 'maps';

const AIStudio: React.FC<AIStudioProps> = ({ isOpen, onClose }) => {
  const [activeTool, setActiveTool] = useState<Tool>('image-gen');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  
  // Image Edit State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Video State
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const getClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

  const handleImageGen = async () => {
    setLoading(true);
    setResult(null);
    try {
      const ai = getClient();
      // Using gemini-3-pro-image-preview for high quality images (4K optional, defaulting to 1K for speed)
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: '16:9',
            imageSize: '1K' 
          }
        }
      });
      
      const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
      if (part && part.inlineData) {
        setResult(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
      }
    } catch (e) {
      console.error(e);
      setResult('Error generating image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageEdit = async () => {
    if (!selectedImage) return;
    setLoading(true);
    setResult(null);
    try {
      const ai = getClient();
      // Using gemini-2.5-flash-image for editing
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/png', data: selectedImage.split(',')[1] } },
            { text: prompt || "Enhance this image" }
          ]
        }
      });
      
      const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
      if (part && part.inlineData) {
        setResult(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
      }
    } catch (e) {
        console.error(e);
        setResult('Error editing image. Ensure it is a valid format.');
    } finally {
      setLoading(false);
    }
  };

  const handleMapsQuery = async () => {
    setLoading(true);
    setResult(null);
    try {
      const ai = getClient();
      // Using gemini-2.5-flash with googleMaps tool
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          tools: [{ googleMaps: {} }],
        }
      });
      
      // Extract text
      setResult(response.text || 'No information found.');
      // Note: Grounding metadata (maps links) would be in response.candidates[0].groundingMetadata
      // For simplicity in this demo, we display the text.
    } catch (e) {
      console.error(e);
      setResult('Error querying Maps.');
    } finally {
      setLoading(false);
    }
  };

  const handleVideoGen = async () => {
    // Check for API Key Selection (Mandatory for Veo)
    if (window.aistudio && !await window.aistudio.hasSelectedApiKey()) {
        await window.aistudio.openSelectKey();
        // Race condition mitigation: Proceed assuming key selected or user will retry
    }

    setLoading(true);
    setVideoUrl(null);
    try {
       const ai = getClient();
       // Using veo-3.1-fast-generate-preview
       let operation = await ai.models.generateVideos({
         model: 'veo-3.1-fast-generate-preview',
         prompt: prompt,
         config: {
           numberOfVideos: 1,
           resolution: '720p',
           aspectRatio: '16:9'
         }
       });

       // Polling
       while (!operation.done) {
         await new Promise(resolve => setTimeout(resolve, 5000));
         operation = await ai.operations.getVideosOperation({ operation: operation });
       }
       
       const uri = operation.response?.generatedVideos?.[0]?.video?.uri;
       if (uri) {
         // Appending API Key is required for fetching the bytes
         setVideoUrl(`${uri}&key=${process.env.API_KEY}`);
       } else {
         setResult('Failed to generate video.');
       }
    } catch (e) {
      console.error(e);
      setResult('Error generating video. Please ensure you have a paid project selected.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 animate-fade-in text-white">
      <div className="w-full max-w-6xl h-[90vh] bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-neutral-950 p-6 flex flex-col gap-2 border-r border-white/5">
           <div className="flex items-center gap-2 mb-8 text-japan-red">
             <Sparkles className="fill-current" />
             <h2 className="font-serif text-2xl font-bold text-white">AI Studio</h2>
           </div>
           
           <button 
             onClick={() => { setActiveTool('image-gen'); setResult(null); }}
             className={`flex items-center gap-3 p-3 rounded-xl transition-all ${activeTool === 'image-gen' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
           >
             <ImageIcon size={20} />
             <span>Dream Image</span>
           </button>
           <button 
             onClick={() => { setActiveTool('image-edit'); setResult(null); }}
             className={`flex items-center gap-3 p-3 rounded-xl transition-all ${activeTool === 'image-edit' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
           >
             <Wand2 size={20} />
             <span>Magic Edit</span>
           </button>
           <button 
             onClick={() => { setActiveTool('video-gen'); setResult(null); setVideoUrl(null); }}
             className={`flex items-center gap-3 p-3 rounded-xl transition-all ${activeTool === 'video-gen' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
           >
             <Video size={20} />
             <span>Motion (Veo)</span>
           </button>
           <button 
             onClick={() => { setActiveTool('maps'); setResult(null); }}
             className={`flex items-center gap-3 p-3 rounded-xl transition-all ${activeTool === 'maps' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
           >
             <Map size={20} />
             <span>Local Guide</span>
           </button>

           <div className="mt-auto">
             <div className="p-4 bg-japan-red/10 rounded-xl border border-japan-red/20">
               <p className="text-xs text-japan-red/80">Powered by Gemini 2.5 & 3 Pro</p>
             </div>
           </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full z-10 transition-colors">
            <X size={20} />
          </button>

          <div className="flex-1 p-8 overflow-y-auto">
            {/* Header */}
            <div className="mb-8">
               <h3 className="text-3xl font-serif mb-2">
                 {activeTool === 'image-gen' && 'Visualize Your Journey'}
                 {activeTool === 'image-edit' && 'Reimagine Your Photos'}
                 {activeTool === 'video-gen' && 'Cinematic Memories'}
                 {activeTool === 'maps' && 'Ask a Local Guide'}
               </h3>
               <p className="text-gray-400">
                 {activeTool === 'image-gen' && 'Describe a scene in Japan you want to see. Uses Gemini 3 Pro.'}
                 {activeTool === 'image-edit' && 'Upload a photo and use text to edit it. Uses Gemini 2.5 Flash Image.'}
                 {activeTool === 'video-gen' && 'Create a short video from text. Uses Veo 3.1.'}
                 {activeTool === 'maps' && 'Find hidden gems and real-time info. Uses Gemini 2.5 Flash + Google Maps.'}
               </p>
            </div>

            {/* Content Area */}
            <div className="grid lg:grid-cols-2 gap-8 h-full pb-20">
               {/* Controls */}
               <div className="space-y-6">
                  {activeTool === 'image-edit' && (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      {selectedImage ? (
                        <img src={selectedImage} alt="Upload" className="h-48 mx-auto object-contain rounded-lg" />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-gray-400">
                          <Upload size={32} />
                          <span>Click to upload image</span>
                        </div>
                      )}
                      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Prompt</label>
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={
                        activeTool === 'maps' ? "Find me a quiet tea house in Kyoto near Gion..." :
                        activeTool === 'image-edit' ? "Make it sunset, remove the crowd..." :
                        "A futuristic neon Tokyo street in rain..."
                      }
                      className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:ring-1 focus:ring-japan-red focus:outline-none resize-none"
                    />
                  </div>

                  <button 
                    disabled={loading || !prompt || (activeTool === 'image-edit' && !selectedImage)}
                    onClick={() => {
                      if (activeTool === 'image-gen') handleImageGen();
                      if (activeTool === 'image-edit') handleImageEdit();
                      if (activeTool === 'maps') handleMapsQuery();
                      if (activeTool === 'video-gen') handleVideoGen();
                    }}
                    className="w-full py-4 bg-japan-red hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    {loading ? 'Generating...' : 'Generate Magic'}
                  </button>
                  
                  {activeTool === 'video-gen' && (
                     <p className="text-xs text-gray-500 text-center">Video generation takes a minute. Please wait.</p>
                  )}
               </div>

               {/* Result View */}
               <div className="bg-black/50 rounded-2xl border border-white/10 flex items-center justify-center min-h-[400px] overflow-hidden relative">
                  {loading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm z-10">
                      <div className="relative">
                        <div className="w-16 h-16 border-4 border-japan-red/30 border-t-japan-red rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles size={20} className="text-japan-red animate-pulse" />
                        </div>
                      </div>
                      <p className="mt-4 text-sm tracking-widest uppercase animate-pulse">Creating...</p>
                    </div>
                  )}

                  {!loading && !result && !videoUrl && (
                    <div className="text-gray-600 text-center">
                      <Sparkles size={48} className="mx-auto mb-4 opacity-20" />
                      <p>Result will appear here</p>
                    </div>
                  )}

                  {result && !result.startsWith('data:') && (
                     <div className="p-8 prose prose-invert max-w-none">
                        <p className="whitespace-pre-wrap">{result}</p>
                     </div>
                  )}

                  {result && result.startsWith('data:') && (
                    <img src={result} alt="Generated" className="w-full h-full object-contain" />
                  )}
                  
                  {videoUrl && (
                     <video controls className="w-full h-full" autoPlay loop>
                       <source src={videoUrl} type="video/mp4" />
                       Your browser does not support the video tag.
                     </video>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStudio;
