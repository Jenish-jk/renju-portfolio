import PyPDF2

with open('public/Renju_merged (1)_removed.pdf', 'rb') as file:
    reader = PyPDF2.PdfReader(file)
    text = ''
    for page in reader.pages:
        text += page.extract_text() + '\n'
        
with open('resume_text.txt', 'w', encoding='utf-8') as f:
    f.write(text)
