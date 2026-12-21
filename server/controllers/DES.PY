from Crypto.Cipher import DES
from Crypto.Util.Padding import pad, unpad

# DES key must be exactly 8 bytes
des_key = b'8bytekey'

# Create DES cipher
des_cipher = DES.new(des_key, DES.MODE_ECB)

# Input data
data = b'Shivam Password is 12345'

# Encryption
des_encrypted = des_cipher.encrypt(pad(data, DES.block_size))

# Decryption
des_decrypted = unpad(
    des_cipher.decrypt(des_encrypted),
    DES.block_size
)

print("Original Data:", data.decode())
print("DES Encrypted:", des_encrypted.hex())
print("DES Decrypted:", des_decrypted.decode())