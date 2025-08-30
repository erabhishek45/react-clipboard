import { FaAws, FaBolt, FaCheckCircle, FaEye, FaFacebook, FaFont, FaGoogle, FaInstagram, FaList, FaMicrosoft, FaSearch, FaShieldAlt, FaSyncAlt, FaTwitter } from "react-icons/fa";
import { FaShield } from "react-icons/fa6";
import logoImg from '../assets/logo.svg';
import image1 from '../assets/clipboard1.avif';
import image2 from '../assets/clipboard2.avif';
import image3 from '../assets/clipboard3.avif';
import bgImage from '../assets/bg-header-desktop.png';



export const assets = {
    logoImg,
    image1,
    image2,
    image3,
    bgImage
}


export const logos = [
    {icon:FaGoogle},
    {icon:FaFacebook},
    {icon:FaTwitter},
    {icon:FaInstagram},
    {icon:FaMicrosoft},
    {icon:FaAws},
]

export const workflowData = [
    {
        icon:FaList,
        title: "Create blacklists",
        content: "Ensure sensitive information never makes its way to your clipboard by excluding certain sources."
    },
    {
        icon:FaFont,
        title: "Plain text snippets",
        content: "Ensure sensitive information never makes its way to your clipboard by excluding certain sources."
    },
    {
        icon:FaEye,
        title: "Sneak preview",
        content: "Quick preview of all snippets on your clipboard for easy access."
    },
]

export const featureData = [
    {
        icon:FaSyncAlt,
        title:"Cloud Sync",
        content:"Automatically sync your clipboard across all your devices. Start on your phone, continue on your computer.",
        features:[
            {
                icon:FaCheckCircle,
                data:'Real time Synchronization'
            },
            {
                icon:FaCheckCircle,
                data:'End to end encryption'
            },
            {
                icon:FaCheckCircle,
                data:'Unlimited devices'
            },
        ]
    },

    {
        icon:FaSearch,
        title:"Smart Search",
        content:"Find anything you've copied with powerful search and filtering options.",
        features:[
            {
                icon:FaCheckCircle,
                data:'Content-based search'
            },
            {
                icon:FaCheckCircle,
                data:'Category organization'
            },
            {
                icon:FaCheckCircle,
                data:'Date filters'
            },
        ]
    },

    {
        icon:FaShieldAlt,
        title:"Security & Privacy",
        content:"Your data is protected with enterprise-grade security measures.",
        features:[
            {
                icon:FaCheckCircle,
                data:'Zero-knowledge encryption'
            },
            {
                icon:FaCheckCircle,
                data:'Two-factor authentication'
            },
            {
                icon:FaCheckCircle,
                data:'Privacy-focused design'
            },
        ]
    },

    {
        icon:FaBolt,
        title:"Quick Actions",
        content:"Perform actions on your clips with customizable shortcuts.",
        features:[
            {
                icon:FaCheckCircle,
                data:'Custom keyboard shortcuts'
            },
            {
                icon:FaCheckCircle,
                data:'Quick formatting'
            },
            {
                icon:FaCheckCircle,
                data:'One-click sharing'
            },
        ]
    },
]