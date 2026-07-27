import wave
import struct
import math
import os

def generate_tone(filename, frequency, duration_ms, wave_type='sine'):
    sample_rate = 44100
    num_samples = int(sample_rate * (duration_ms / 1000.0))
    
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    
    with wave.open(filename, 'w') as wav_file:
        wav_file.setnchannels(1) # Mono
        wav_file.setsampwidth(2) # 2 bytes per sample (16 bit)
        wav_file.setframerate(sample_rate)
        
        for i in range(num_samples):
            t = float(i) / sample_rate
            # Fade out at the end
            envelope = 1.0
            if i > num_samples * 0.8:
                envelope = 1.0 - ((i - num_samples * 0.8) / (num_samples * 0.2))
                
            if wave_type == 'sine':
                # Two tone chime for correct (e.g. C5 then E5)
                if i < num_samples / 2:
                    val = math.sin(2.0 * math.pi * frequency * t)
                else:
                    val = math.sin(2.0 * math.pi * (frequency * 1.25) * t)
            elif wave_type == 'buzz':
                # Sawtooth buzz for skip
                val = 2.0 * (t * frequency - math.floor(0.5 + t * frequency))
                
            # Scale to 16 bit integer range and apply envelope
            sample_val = int(val * 32767.0 * 0.5 * envelope)
            
            # Pack as short (16 bit signed integer)
            wav_file.writeframesraw(struct.pack('<h', sample_val))

print("Generating sounds...")
generate_tone('assets/sounds/correct.wav', 523.25, 300, 'sine') # C5 -> E5
generate_tone('assets/sounds/skip.wav', 150.0, 200, 'buzz')
print("Done!")
