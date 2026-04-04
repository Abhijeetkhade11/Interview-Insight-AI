import VapiModule from '@vapi-ai/web';
const Vapi = VapiModule.default || VapiModule;

class VapiService {
    constructor() {
        this.vapi = null;
        this.publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
    }

    init() {
        const key = import.meta.env.VITE_VAPI_PUBLIC_KEY;
        if (!this.vapi && key && key !== 'your_public_key_here') {
            this.publicKey = key;
            this.vapi = new Vapi(this.publicKey);
            console.log('Vapi initialized successfully with key:', this.publicKey.substring(0, 5) + '...');
        } else if (!key || key === 'your_public_key_here') {
            console.warn('Vapi Public Key is still set to placeholder. Please restart Vite.');
        }
        return this.vapi;
    }

    start(assistantId, assistantOverrides) {
        if (!this.vapi) this.init();
        if (this.vapi) {
            return this.vapi.start(assistantId, assistantOverrides);
        }
        console.error('Vapi not initialized or API key missing');
    }

    stop() {
        if (this.vapi) {
            this.vapi.stop();
        }
    }

    setMuted(isMuted) {
        if (this.vapi) {
            this.vapi.setMuted(isMuted);
        }
    }

    on(event, callback) {
        if (this.vapi) {
            this.vapi.on(event, callback);
        }
    }
}

export const vapiService = new VapiService();
export default vapiService;
