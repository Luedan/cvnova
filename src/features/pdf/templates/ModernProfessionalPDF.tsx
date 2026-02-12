import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
} from '@react-pdf/renderer';
import { type CVData } from '@/shared/types/cv';

// Registrar fuentes (puedes usar fuentes de Google Fonts o custom)
// Font.register({
//   family: 'Inter',
//   src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2',
// });

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 20,
    borderBottom: '3pt solid #2563eb',
    paddingBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    fontSize: 9,
    color: '#64748b',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#1e293b',
    textAlign: 'justify',
  },
  experienceItem: {
    marginBottom: 12,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  company: {
    fontSize: 11,
    color: '#64748b',
    marginBottom: 2,
  },
  dateRange: {
    fontSize: 9,
    color: '#64748b',
  },
  description: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#475569',
    marginTop: 4,
  },
  achievements: {
    marginTop: 4,
  },
  achievement: {
    fontSize: 10,
    color: '#475569',
    marginBottom: 2,
    paddingLeft: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillTag: {
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    padding: '4 8',
    borderRadius: 4,
    fontSize: 9,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
});

interface ModernProfessionalPDFProps {
  data: CVData;
}

export const ModernProfessionalPDF = ({ data }: ModernProfessionalPDFProps) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications } = data;

  const formatDateRange = (start: string, end?: string, isCurrent?: boolean) => {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    };

    const startFormatted = formatDate(start);
    const endFormatted = end && !isCurrent ? formatDate(end) : 'Presente';
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.firstName} {personalInfo.lastName}
          </Text>
          {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
          <View style={styles.contactInfo}>
            {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text style={styles.contactItem}>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text style={styles.contactItem}>{personalInfo.location}</Text>}
            {personalInfo.linkedin && <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>}
          </View>
        </View>

        {/* Summary */}
        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resumen Profesional</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experiencia Laboral</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <View style={styles.jobHeader}>
                  <View>
                    <Text style={styles.jobTitle}>{exp.position}</Text>
                    <Text style={styles.company}>{exp.company}</Text>
                  </View>
                  <Text style={styles.dateRange}>
                    {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                  </Text>
                </View>
                <Text style={styles.description}>{exp.description}</Text>
                {exp.achievements && exp.achievements.length > 0 && (
                  <View style={styles.achievements}>
                    {exp.achievements.map((achievement, idx) => (
                      <Text key={idx} style={styles.achievement}>
                        • {achievement}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Educación</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.experienceItem}>
                <View style={styles.jobHeader}>
                  <View>
                    <Text style={styles.jobTitle}>
                      {edu.degree} en {edu.field}
                    </Text>
                    <Text style={styles.company}>{edu.institution}</Text>
                  </View>
                  <Text style={styles.dateRange}>
                    {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                  </Text>
                </View>
                {edu.grade && <Text style={styles.description}>Calificación: {edu.grade}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Skills & Languages - Two columns */}
        <View style={styles.twoColumn}>
          {/* Skills */}
          {skills.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Habilidades</Text>
              <View style={styles.skillsContainer}>
                {skills.map((skill) => (
                  <View key={skill.id} style={styles.skillTag}>
                    <Text>{skill.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Idiomas</Text>
              {languages.map((lang) => (
                <Text key={lang.id} style={styles.description}>
                  {lang.name} - {lang.level}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificaciones</Text>
            {certifications.map((cert) => (
              <View key={cert.id} style={styles.experienceItem}>
                <Text style={styles.jobTitle}>{cert.name}</Text>
                <Text style={styles.company}>
                  {cert.issuer} - {new Date(cert.date).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};
