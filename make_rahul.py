with open(r'C:\cod 2\generate_academic_pdf.py', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace('| Pushkar Barsagade |', '| Rahul Patwa |')
code = code.replace('<strong>Mr. Pushkar Barsagade</strong>', '<strong>Mr. Rahul Patwa</strong>')
code = code.replace('Mr. Pushkar Barsagade of B.Sc.', 'Mr. Rahul Patwa of B.Sc.')
code = code.replace(
    'I, <strong>Pushkar Barsagade</strong> (alongside project partner <strong>Rahul Patwa</strong>), created and launched',
    'I, <strong>Rahul Patwa</strong> (alongside project partner <strong>Pushkar Barsagade</strong>), created and launched'
)
code = code.replace(
    '<strong>Pushkar Barsagade</strong> and <strong>Rahul Patwa</strong> built practical interactive tools',
    '<strong>Rahul Patwa</strong> and <strong>Pushkar Barsagade</strong> built practical interactive tools'
)

old_sec7 = '''    <h1 class="doc-heading" style="margin-top: 24px;">7. Individual Contributions &amp; Dedication</h1>
    <div style="background: #f9fafb; border: 1px solid #d1d5db; padding: 14px 20px; border-radius: 4px; margin: 10px 0;">
      <strong style="font-size: 10.5pt; color: #1e3a8a;">Pushkar Barsagade (Individual Role &amp; Contributions)</strong>
      <ul style="margin-top: 6px; margin-bottom: 8px; font-size: 9.5pt;">
        <li><strong>Full-Stack Web Development:</strong> Built the AWARE platform using React, TypeScript, Tailwind CSS, and deployed it online for public access.</li>
        <li><strong>Interactive Tool Engineering:</strong> Developed the Sugar Cube Calculator, Myth vs. Fact cards, Waste Sorting Explorer, and instant English/Hindi language switcher.</li>
        <li><strong>Scoring &amp; Analytics Engine:</strong> Implemented automated pre-test/post-test scoring, knowledge gain calculations, and the participant analytics dashboard.</li>
        <li><strong>Local Field Outreach:</strong> Conducted in-person offline surveys across Nagpur areas and compiled the final individual report.</li>
      </ul>
      <p style="font-size: 9.5pt; margin-bottom: 0; font-style: italic; color: #374151;">
        <strong>Dedication:</strong> This individual report is dedicated to advancing accessible, science-based public health and environmental awareness for everyday citizens.
      </p>
    </div>'''

new_sec7 = '''    <h1 class="doc-heading" style="margin-top: 24px;">7. Individual Contributions &amp; Dedication</h1>
    <div style="background: #f9fafb; border: 1px solid #d1d5db; padding: 14px 20px; border-radius: 4px; margin: 10px 0;">
      <strong style="font-size: 10.5pt; color: #1e3a8a;">Rahul Patwa (Individual Role &amp; Contributions)</strong>
      <ul style="margin-top: 6px; margin-bottom: 8px; font-size: 9.5pt;">
        <li><strong>Scientific Curriculum &amp; Quiz Design:</strong> Researched and drafted the pre-test and post-test questions across Food &amp; Nutrition, Human Physiology, and Environmental Waste tracks.</li>
        <li><strong>Bilingual Content &amp; Explanations:</strong> Helped refine everyday scientific explanations and myth-vs-fact cards in simple English and Hindi for non-technical readers.</li>
        <li><strong>Online Community Dissemination:</strong> Led digital sharing across Reddit, Quora, Telegram channels, and WhatsApp groups to gather broad online responses.</li>
        <li><strong>Offline Outreach &amp; Data Compilation:</strong> Conducted local in-person surveys in Nagpur, organized participant takeaways, and compiled this individual report.</li>
      </ul>
      <p style="font-size: 9.5pt; margin-bottom: 0; font-style: italic; color: #374151;">
        <strong>Dedication:</strong> This individual report is dedicated to bridging everyday biological science and practical community health awareness.
      </p>
    </div>'''

assert old_sec7 in code, 'old_sec7 not found!'
code = code.replace(old_sec7, new_sec7)

code = code.replace('cep_report_final.html', 'cep_report_rahul.html')
code = code.replace('Pushkar_Barsagade_CEP_Survey_Report.pdf', 'Rahul_Patwa_CEP_Survey_Report.pdf')

with open(r'C:\cod 2\generate_rahul_pdf.py', 'w', encoding='utf-8') as f:
    f.write(code)
print('Created C:\\cod 2\\generate_rahul_pdf.py')
