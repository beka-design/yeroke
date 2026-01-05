
import qrcode
from PIL import Image

# URL to the menu section
url = "https://yeroke.netlify.app/#menu"

# Create QR code instance
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=10,
    border=4,
)

# Add data to the instance
qr.add_data(url)
qr.make(fit=True)

# Create an image from the QR Code instance
img = qr.make_image(fill_color="black", back_color="white")

# Save the image
img.save("menu_qr.png")
print("QR code generated and saved as menu_qr.png")
