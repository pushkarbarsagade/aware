with open(r'C:\cod 2\generate_academic_pdf.py', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace('| Pushkar Barsagade |', '| Pushkar Barsagade & Rahul Patwa |')

# Cover Page: both names
code = code.replace(
    '<strong>Mr. Pushkar Barsagade</strong><br>',
    '<strong>Mr. Pushkar Barsagade</strong><br>\n        <strong>Mr. Rahul Patwa</strong><br>'
)

# Certificate Page: both names and plural "have"
code = code.replace(
    'This is to certify that Mr. Pushkar Barsagade of B.Sc. Semester 5 Biotechnology has',
    'This is to certify that Mr. Pushkar Barsagade and Mr. Rahul Patwa of B.Sc. Semester 5 Biotechnology have'
)

# Intro POV
code = code.replace(
    'I, <strong>Pushkar Barsagade</strong> (alongside project partner <strong>Rahul Patwa</strong>), created and launched',
    '<strong>Pushkar Barsagade</strong> and <strong>Rahul Patwa</strong> created and launched'
)

# Section 7: Joint Co-Developers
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

new_sec7 = '''    <h1 class="doc-heading" style="margin-top: 24px;">7. Project Development &amp; Execution</h1>
    <p>
      This Community Engagement Project, including platform design, full-stack web development, content curation, and online/offline outreach, was developed and executed by:
    </p>
    <div style="background: #f9fafb; border: 1px solid #d1d5db; padding: 14px 20px; border-radius: 4px; margin: 12px 0;">
      <div style="margin-bottom: 10px;">
        <strong style="font-size: 10.5pt; color: #1e3a8a;">1. Pushkar Barsagade (Joint Project Developer &amp; Technical Lead)</strong><br>
        <span style="font-size: 9pt; color: #4b5563;">
          B.Sc. Biotechnology (5th Semester) • Full-stack architecture, UI/UX design, data analytics, and joint report authoring.
        </span>
      </div>
      <div>
        <strong style="font-size: 10.5pt; color: #1e3a8a;">2. Rahul Patwa (Joint Project Developer &amp; Research Lead)</strong><br>
        <span style="font-size: 9pt; color: #4b5563;">
          B.Sc. Biotechnology (5th Semester) • Content research, digital channel dissemination (Reddit, Quora, Telegram), data compilation, and joint report authoring.
        </span>
      </div>
    </div>'''

assert old_sec7 in code, 'old_sec7 not found!'
code = code.replace(old_sec7, new_sec7)

# Acknowledgement Page: plural "We" and both names
code = code.replace('I would like to express my sincere gratitude', 'We would like to express our sincere gratitude')
code = code.replace('I also thank the faculty members', 'We also thank the faculty members')
code = code.replace(
    '''      <div style="text-align: right; margin: 36px 12px 0 12px; font-size: 11.5pt; line-height: 1.8;">
        <strong>Mr. Pushkar Barsagade</strong><br>
        <strong>Mr. Rahul Patwa</strong><br>
        B.Sc. Semester 5 Biotechnology
      </div>''',
    '''      <div style="text-align: right; margin: 36px 12px 0 12px; font-size: 11.5pt; line-height: 1.8;">
        <strong>Mr. Pushkar Barsagade</strong><br>
        <strong>Mr. Rahul Patwa</strong><br>
        B.Sc. Semester 5 Biotechnology
      </div>'''
)

code = code.replace('cep_report_final.html', 'cep_report_group.html')
code = code.replace('Pushkar_Barsagade_CEP_Survey_Report.pdf', 'Group_CEP_Survey_Report_Pushkar_Rahul.pdf')

with open(r'C:\cod 2\generate_group_pdf.py', 'w', encoding='utf-8') as f:
    f.write(code)
print('Created C:\\cod 2\\generate_group_pdf.py')
