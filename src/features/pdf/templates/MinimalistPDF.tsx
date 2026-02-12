import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
} from '@react-pdf/renderer';
import { type CVData } from '@/shared/types/cv';

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
    color: '#111827',
  },
  header: {
    marginBottom: 30,
    borderTop: '1pt solid #000000',
    borderBottom: '1pt solid #000000',
    paddingVertical: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
    letterSpacing: 1,
  },
  title: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    fontSize: 9,
    color: '#6b7280',
    marginTop: 10,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.7,
    color: '#374151',
    textAlign: 'justify',
  },
  experienceItem: {
    marginBottom: 18,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
  company: {
    fontSize: 10,
    color: '#6b7280',
    marginBottom: 6,
  },
  dateRange: {
    fontSize: 9,
    color: '#9ca3af',
  },
  description: {
    fontSize: 10,
    lineHeight: 1.6,
    color: '#4b5563',
  },
  achievements: {
    marginTop: 6,
  },
  achievement: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 3,
    paddingLeft: 10,
  },
  skillsList: {
    flexDirection: 'column',
    gap: 5,
  },
  skillItem: {
    fontSize: 10,
    color: '#374151',
    paddingLeft: 5,
  },
  divider: {
    height: 0.5,
    backgroundColor: '#e5e7eb',
    marginVertical: 8,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 30,
  },
  column: {
    flex: 1,
  },
});

interface MinimalistPDFProps {
  data: CVData;
}

export const MinimalistPDF = ({ data }: MinimalistPDFProps) => {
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
        {/* Minimalist Header */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.firstName} {personalInfo.lastName}
          </Text>
          {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
          <View style={styles.contactInfo}>
            {personalInfo.email && <Text>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text>•</Text>}
            {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text>•</Text>}
            {personalInfo.location && <Text>{personalInfo.location}</Text>}
          </View>
        </View>

        {/* Summary */}
        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resumen</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experiencia</Text>
            {experience.map((exp, index) => (
              <View key={exp.id}>
                {index > 0 && <View style={styles.divider} />}
                <View style={styles.experienceItem}>
                  <View style={styles.jobHeader}>
                    <View style={{ flex: 1 }}>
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
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Educación</Text>
            {education.map((edu, index) => (
              <View key={edu.id}>
                {index > 0 && <View style={styles.divider} />}
                <View style={styles.experienceItem}>
                  <View style={styles.jobHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.jobTitle}>
                        {edu.degree} en {edu.field}
                      </Text>
                      <Text style={styles.company}>{edu.institution}</Text>
                    </View>
                    <Text style={styles.dateRange}>
                      {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Skills & Languages */}
        <View style={styles.twoColumn}>
          {skills.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Habilidades</Text>
              <View style={styles.skillsList}>
                {skills.map((skill) => (
                  <Text key={skill.id} style={styles.skillItem}>
                    • {skill.name}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {languages.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Idiomas</Text>
              <View style={styles.skillsList}>
                {languages.map((lang) => (
                  <Text key={lang.id} style={styles.skillItem}>
                    • {lang.name} ({lang.level})
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificaciones</Text>
            {certifications.map((cert) => (
              <View key={cert.id} style={{ marginBottom: 8 }}>
                <Text style={styles.jobTitle}>{cert.name}</Text>
                <Text style={styles.company}>
                  {cert.issuer} • {new Date(cert.date).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};
