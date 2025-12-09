import Image from 'next/image'
import React from 'react'
import { BiCheck } from 'react-icons/bi'
import { FaInstagram } from 'react-icons/fa' // Necesitas instalar react-icons si no lo tienes

const InfoInstagram = () => {
    return (
        <div className='pt-16 pb-16'>
            <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>

                {/* Instagram Profile Card (Diseño personalizado) */}
                <div className='flex justify-center lg:justify-start'>
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 w-full max-w-sm">
                        {/* Cabecera del perfil */}
                        <div className="flex items-center space-x-4">
                            {/* Círculo con gradiente de Instagram */}
                            <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
                                <div className="bg-white p-[2px] rounded-full">
                                    {/* IMPORTANTE: Pon aquí tu foto de perfil real o una genérica */}
                                    <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden relative">
                                        {/* Si no tienes la imagen a mano, usa este placeholder o pon tu componente <Image /> */}
                                        <Image
                                            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
                                            alt="Profile"
                                            layout="fill"
                                            objectFit="cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-1">
                                    genuine_24.ec
                                    <span className="text-blue-500 text-xs">
                                        <BiCheck className="bg-blue-500 text-white rounded-full p-[1px]" />
                                    </span>
                                </h3>
                                <p className="text-gray-500 text-sm">Empresa / Creador</p>
                            </div>
                        </div>

                        {/* Estadísticas (Simuladas o Estáticas) */}
                        <div className="flex justify-between mt-6 text-center border-t border-b border-gray-100 dark:border-gray-700 py-4">
                            <div>
                                <span className="block font-bold text-gray-900 dark:text-white">100+</span>
                                <span className="text-xs text-gray-500">Posts</span>
                            </div>
                            <div>
                                <span className="block font-bold text-gray-900 dark:text-white">2.5k</span>
                                <span className="text-xs text-gray-500">Followers</span>
                            </div>
                            <div>
                                <span className="block font-bold text-gray-900 dark:text-white">500</span>
                                <span className="text-xs text-gray-500">Following</span>
                            </div>
                        </div>

                        {/* Botón de acción */}
                        <div className="mt-6">
                            <a
                                href="https://www.instagram.com/genuine_24.ec/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-center transition-colors duration-200 flex items-center justify-center gap-2"
                            >
                                <FaInstagram className="text-xl" />
                                Seguir en Instagram
                            </a>
                        </div>
                    </div>
                </div>

                {/* Text content */}
                <div>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold leading-8 lg:leading-tight'>
                        Únete a nuestra comunidad
                    </h1>
                    <p className='mt-6 text-gray-700 dark:text-gray-300'>
                        Síguenos en Instagram para ver fotos exclusivas, historias detrás de escena y promociones especiales.
                    </p>
                    <div className='mt-8'>
                        <div className='flex items-center space-x-2 mb-4'>
                            <BiCheck className="text-pink-600 text-xl" />
                            <span className='text-gray-700 dark:text-gray-300 font-medium'>
                                Inspiración visual diaria
                            </span>
                        </div>
                        <div className='flex items-center space-x-2 mb-4'>
                            <BiCheck className="text-pink-600 text-xl" />
                            <span className='text-gray-700 dark:text-gray-300 font-medium'>
                                Contacto directo por DM
                            </span>
                        </div>
                    </div>
                    <div className='mt-8'>
                        {/* Botón secundario opcional */}
                        <button className='px-10 py-3 border-2 border-gray-800 dark:border-white rounded-lg text-gray-800 dark:text-white text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300'>
                            Ver Galería
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InfoInstagram