import React from 'react'
import { BiCheck } from 'react-icons/bi'
import Script from 'next/script' // Importamos Script de Next.js

const Info = () => {
    return (
        <div className='pt-16 pb-16'>
            <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>

                {/* TikTok Embed Content (Reemplaza a la imagen) */}
                <div className='flex justify-center lg:justify-start'>
                    <blockquote
                        className="tiktok-embed"
                        cite="https://www.tiktok.com/@genuine_24.ec"
                        data-unique-id="genuine_24.ec"
                        data-embed-type="creator"
                        style={{ maxWidth: '780px', minWidth: '288px' }}
                    >
                        <section>
                            <a target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@genuine_24.ec?refer=creator_embed">
                                @genuine_24.ec
                            </a>
                        </section>
                    </blockquote>

                    {/* El script se carga de forma optimizada */}
                    <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />
                </div>

                {/* Text content */}
                <div>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold leading-8 lg:leading-tight'>
                        Síguenos en TikTok
                    </h1>
                    <p className='mt-6 text-gray-700 dark:text-gray-300'>
                        Descubre nuestro contenido exclusivo y mantente al día con las últimas novedades.
                    </p>
                    <div className='mt-8'>
                        <div className='flex items-center space-x-2 mb-4'>
                            <BiCheck className="text-blue-800 text-xl" />
                            <span className='text-gray-700 dark:text-gray-300 font-medium'>
                                Contenido viral y divertido
                            </span>
                        </div>
                        <div className='flex items-center space-x-2 mb-4'>
                            <BiCheck className="text-blue-800 text-xl" />
                            <span className='text-gray-700 dark:text-gray-300 font-medium'>
                                Actualizaciones diarias
                            </span>
                        </div>
                    </div>
                    <div className='mt-8'>
                        <a
                            href="https://www.tiktok.com/@genuine_24.ec"
                            target="_blank"
                            rel="noreferrer"
                            className='px-10 py-3 bg-black text-white rounded-lg text-center cursor-pointer hover:bg-gray-900 transition-all duration-300 inline-block'
                        >
                            Ver Perfil
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Info