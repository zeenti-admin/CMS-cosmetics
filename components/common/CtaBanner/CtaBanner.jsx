'use client'

import manImg from './assets/man.png'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const CtaBanner = () => {
    const [isVisible, setIsVisible] = useState(false);
    const componentRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (componentRef.current) {
            observer.observe(componentRef.current);
        }

        return () => {
            if (componentRef.current) {
                observer.unobserve(componentRef.current);
            }
        };
    }, []);

    return (
        <div
            ref={componentRef}
            className="w-full bg-white  text-white px-4 md:px-0 py-16 md:py-20 overflow-hidden relative"
        >
            <div className="flex flex-col relative md:mt-10 bg-[#032558] md:flex-row rounded-lg items-center pb-0 px-6 pt-10 md:pt-12 md:pb-12 md:px-12 max-w-6xl mx-auto">
                {/* Contenido izquierdo */}
                <div className="w-full md:w-3/5 z-10">
                    <h2
                        className={`text-2xl md:text-3xl text-center md:text-left font-semibold mb-8 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        Ahora también puedes comprar en línea
                    </h2>

                    <div className="flex flex-col md:flex-row   flex-wrap items-center py-5 md:pt-10 ">

                        {/* Seccion 1 */}

                        <div className='flex flex-row space-x-14 md:space-x-8'>
                            {/* Pagos Seguros */}
                            <div
                                className={`flex flex-col items-center text-center transition-all duration-1000 delay-100 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                            >
                                <div className="bg-green-600 p-3 rounded-md mb-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="5" width="20" height="14" rx="2" />
                                        <path d="M2 10h20" />
                                        <circle cx="6" cy="15" r="1" fill="currentColor" />
                                    </svg>
                                </div>
                                <p className="font-semibold">Pagos</p>
                                <p className="font-semibold">Seguros</p>
                            </div>

                            {/* Garantía Asegurada */}
                            <div
                                className={`flex flex-col items-center text-center transition-all duration-1000 delay-200 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                            >
                                <div className="bg-green-600 p-3 rounded-md mb-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        <path d="M12 8v4M10 10h4" />
                                    </svg>
                                </div>
                                <p className="font-semibold">Garantía</p>
                                <p className="font-semibold">Asegurada</p>
                            </div>
                        </div>

                        {/* Seccion 2 */}
                        <div className='flex ml-0 md:ml-8 flex-row space-x-10 md:space-x-8  mt-10 md:mt-0' >
                            {/* Envío Ultra Rápido */}
                            <div
                                className={`flex flex-col items-center text-center transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                            >
                                <div className="bg-green-600 p-3 rounded-md mb-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 3h15v13H1z" />
                                        <path d="M16 8h4l3 3v5h-7V8z" />
                                        <circle cx="5.5" cy="18.5" r="2.5" />
                                        <circle cx="18.5" cy="18.5" r="2.5" />
                                    </svg>
                                </div>
                                <p className="font-semibold">Envío</p>
                                <p className="font-semibold">Ultra Rápido</p>
                            </div>

                            {/* Soporte Profesional */}
                            <div
                                className={`flex flex-col items-center text-center transition-all duration-1000 delay-400 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                            >
                                <div className="bg-green-600 p-3 rounded-md mb-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="10" r="3" />
                                        <path d="M7 20.662V19c0-2.21 2.239-4 5-4s5 1.79 5 4v1.662" />
                                    </svg>
                                </div>
                                <p className="font-semibold">Soporte</p>
                                <p className="font-semibold">Profesional</p>
                            </div>
                        </div>

                    </div>

                    <div className="flex flex-col mt-5 md:mt-10 sm:flex-row gap-4">
                        <a
                            href="https://tienda.bdc.com.co/collections/motocargueros/"
                            className={`inline-flex items-center justify-center py-3 px-6 bg-white text-[#0c2050] font-medium text-base md:text-lg rounded-md hover:bg-gray-100 transition-all duration-300 transform ${isVisible ? 'opacity-100 translate-x-0 delay-500' : 'opacity-0 -translate-x-10'
                                }`}
                        >
                            Ver Motocargueros
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </a>

                        <a
                            href="https://tienda.bdc.com.co/collections/repuestos/"
                            className={`inline-flex items-center justify-center py-3 px-6 bg-orange-400 text-white font-medium text-base md:text-lg rounded-md hover:bg-orange-500 transition-all duration-300 transform ${isVisible ? 'opacity-100 translate-x-0 delay-600' : 'opacity-0 -translate-x-10'
                                }`}
                        >
                            Buscar Repuestos
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Imagen derecha */}
                <div
                    className={`w-[200px] mt-5 md:mt-0 md:w-[400px] flex md:absolute right-5 bottom-0 transition-all duration-1000 delay-700 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                        }`}
                >
                    <Image
                        src={manImg}
                        alt="Persona comprando en línea con su teléfono"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </div>
        </div>
    );
};

export default CtaBanner;